"use client";
import { useCallback, useEffect, useState } from "react";
import { SandwichRow } from "./Reviews";

type Review = { id: string; name: string; rating: number; text: string; status: "pending" | "approved"; createdAt: string };

// Private page for Azzie: /reviews-admin?key=YOUR_KEY. New reviews wait here until approved.
export default function ReviewsAdmin() {
  const [key, setKey] = useState("");
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [denied, setDenied] = useState(false);

  const load = useCallback(async (k: string) => {
    const r = await fetch(`/api/reviews?key=${encodeURIComponent(k)}`, { cache: "no-store" });
    const d = await r.json();
    const list = (d.reviews ?? []) as Review[];
    // The public list has no status field, so a wrong key shows up as reviews without one
    if (list.length && !list[0].status) { setDenied(true); setReviews([]); return; }
    setDenied(false);
    setReviews(list);
  }, []);

  useEffect(() => {
    const k = new URLSearchParams(window.location.search).get("key") ?? "";
    setKey(k);
    if (k) load(k);
    else setDenied(true);
  }, [load]);

  const act = async (id: string, method: "PATCH" | "DELETE", status?: Review["status"]) => {
    if (method === "DELETE" && !window.confirm("Delete this review for good?")) return;
    const r = await fetch(`/api/reviews?id=${id}&key=${encodeURIComponent(key)}`, {
      method,
      headers: { "content-type": "application/json" },
      body: method === "PATCH" ? JSON.stringify({ status }) : undefined,
    });
    if (r.status === 401) return setDenied(true);
    load(key);
  };

  const pending = reviews?.filter((r) => r.status === "pending") ?? [];
  const live = reviews?.filter((r) => r.status === "approved") ?? [];

  const card = (r: Review) => (
    <li key={r.id} className="rounded-[1.6rem] bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="display text-xl">{r.name}</p>
        <SandwichRow value={r.rating} size="h-5 w-5" />
      </div>
      <p className="mt-2 leading-relaxed text-ink/75">{r.text}</p>
      <p className="mt-2 text-xs text-ink/40">{new Date(r.createdAt).toLocaleString("en-GB", { timeZone: "Europe/London" })}</p>
      <div className="mt-4 flex gap-2">
        {r.status === "pending" ? (
          <button onClick={() => act(r.id, "PATCH", "approved")} className="btn btn-orange px-5 py-2.5">Approve</button>
        ) : (
          <button onClick={() => act(r.id, "PATCH", "pending")} className="btn btn-ghost px-5 py-2">Hide</button>
        )}
        <button onClick={() => act(r.id, "DELETE")} className="btn btn-ghost px-5 py-2 text-sauce">Delete</button>
      </div>
    </li>
  );

  return (
    <main className="min-h-screen bg-paper">
      <div className="mx-auto max-w-2xl px-5 py-14">
        <a href="/" className="text-sm font-bold uppercase tracking-[.14em] text-ink/50">Back to the site</a>
        <h1 className="display mt-4 text-5xl">Reviews</h1>
        {denied ? (
          <p className="mt-6 text-lg text-ink/70">This page needs your private link. Ask Integrate for it.</p>
        ) : !reviews ? (
          <p className="mt-6 text-ink/60">Loading...</p>
        ) : (
          <>
            <h2 className="display mt-10 text-2xl">Waiting for approval ({pending.length})</h2>
            {pending.length ? <ul className="mt-4 space-y-3">{pending.map(card)}</ul> : <p className="mt-3 text-ink/60">Nothing new.</p>}
            <h2 className="display mt-12 text-2xl">Live on the site ({live.length})</h2>
            {live.length ? <ul className="mt-4 space-y-3">{live.map(card)}</ul> : <p className="mt-3 text-ink/60">None yet.</p>}
          </>
        )}
      </div>
    </main>
  );
}
