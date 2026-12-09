import { NextResponse } from "next/server";
import { put, list, get, del } from "@vercel/blob";

// Customer reviews. Each review is one private JSON blob: reviews/<id>.json
// New reviews arrive as "pending" and only show on the site once approved on /reviews-admin.
// Without BLOB_READ_WRITE_TOKEN (local dev) reviews live in memory so the UI can still be tested.

export const dynamic = "force-dynamic";

export type Review = {
  id: string;
  name: string;
  rating: number;
  text: string;
  status: "pending" | "approved";
  createdAt: string;
};
export type PublicReview = Omit<Review, "status">;

const PREFIX = "reviews/";
const MAX_REVIEWS = 1000;
const hasBlob = !!process.env.BLOB_READ_WRITE_TOKEN;
const ADMIN_KEY = process.env.REVIEWS_ADMIN_KEY || (hasBlob ? "" : "dev");
const mem = (globalThis as unknown as { __reviews?: Map<string, Review> }).__reviews ??= new Map();

const isAdmin = (req: Request) => !!ADMIN_KEY && new URL(req.url).searchParams.get("key") === ADMIN_KEY;
const str = (v: unknown, max: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const validId = (id: string | null) => !!id && /^[a-z0-9]{6,32}$/.test(id);

async function readOne(pathname: string): Promise<Review | null> {
  if (!hasBlob) return mem.get(pathname.slice(PREFIX.length, -5)) ?? null;
  try {
    const res = await get(pathname, { access: "private", useCache: false });
    if (!res || res.statusCode !== 200) return null;
    return JSON.parse(await new Response(res.stream).text()) as Review;
  } catch {
    return null;
  }
}

async function readAll(): Promise<Review[]> {
  let all: Review[];
  if (!hasBlob) all = [...mem.values()];
  else {
    const blobs: { pathname: string }[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix: PREFIX, cursor, limit: 1000 });
      blobs.push(...page.blobs);
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    all = (await Promise.all(blobs.map((b) => readOne(b.pathname)))).filter((r): r is Review => !!r);
  }
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

async function save(r: Review) {
  if (!hasBlob) { mem.set(r.id, r); return; }
  await put(`${PREFIX}${r.id}.json`, JSON.stringify(r), {
    access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json", cacheControlMaxAge: 60,
  });
}

export async function GET(req: Request) {
  const all = await readAll();
  if (isAdmin(req)) return NextResponse.json({ reviews: all }, { headers: { "cache-control": "no-store" } });
  const reviews: PublicReview[] = all.filter((r) => r.status === "approved").map(({ id, name, rating, text, createdAt }) => ({ id, name, rating, text, createdAt }));
  return NextResponse.json({ reviews }, { headers: { "cache-control": "no-store" } });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (str(body?.website, 200)) return NextResponse.json({ ok: true }); // honeypot: bots fill hidden fields
  const name = str(body?.name, 40);
  const text = str(body?.text, 600);
  const rating = Math.round(Number(body?.rating));
  if (!(rating >= 1 && rating <= 5)) return NextResponse.json({ error: "Pick how many sandwiches you'd give it." }, { status: 400 });
  if (!name) return NextResponse.json({ error: "Add your name." }, { status: 400 });
  if (text.length < 3) return NextResponse.json({ error: "Write a few words about the food." }, { status: 400 });
  const all = await readAll();
  if (all.length >= MAX_REVIEWS) return NextResponse.json({ error: "Reviews are full right now. Try again soon." }, { status: 429 });
  const review: Review = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    name, rating, text,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  await save(review);
  return NextResponse.json({ ok: true });
}

export async function PATCH(req: Request) {
  if (!isAdmin(req)) return NextResponse.json({ error: "Not allowed" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!validId(id)) return NextResponse.json({ error: "Bad id" }, { status: 400 });
  const r = await readOne(`${PREFIX}${id}.json`);
  if (!r) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const body = await req.json().catch(() => ({}));
  if (body.status === "approved" || body.status === "pending") r.status = body.status;
  await save(r);
  return NextResponse.json({ review: r });
}

export async function DELETE(req: Request) {
  if (!isAdmin(req)) return NextResponse.json({ error: "Not allowed" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!validId(id)) return NextResponse.json({ error: "Bad id" }, { status: 400 });
  if (hasBlob) await del(`${PREFIX}${id}.json`);
  else mem.delete(id!);
  return NextResponse.json({ ok: true });
}
