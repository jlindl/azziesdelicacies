"use client";
import { useEffect, useState } from "react";
import { Sandwich, Sparkle, WhatsApp } from "./icons";
import { waLink } from "@/lib/data";

type PublicReview = { id: string; name: string; rating: number; text: string; createdAt: string };

const LABELS = ["", "Not for me", "It was OK", "Good", "Really good", "Unreal"];

export function SandwichRow({ value, size = "h-6 w-6" }: { value: number; size?: string }) {
  return (
    <span className="flex gap-1 text-ink/25" role="img" aria-label={`${value} out of 5 sandwiches`}>
      {[1, 2, 3, 4, 5].map((i) => <Sandwich key={i} on={i <= Math.round(value)} className={size} />)}
    </span>
  );
}

export default function Reviews({ tone = "cream" }: { tone?: "cream" | "paper" }) {
  const [reviews, setReviews] = useState<PublicReview[] | null>(null);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [trap, setTrap] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/reviews", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setReviews(d.reviews ?? []))
      .catch(() => setReviews([]));
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!rating) return setError("Pick how many sandwiches you'd give it.");
    if (!name.trim()) return setError("Add your name.");
    if (text.trim().length < 3) return setError("Write a few words about the food.");
    // Open WhatsApp straight away (inside the tap, so phones don't block it) with the review typed out for Azzie
    if (!trap) window.open(waMessage, "_blank", "noopener");
    setState("sending");
    try {
      const r = await fetch("/api/reviews", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, text, rating, website: trap }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Couldn't send that. Try again.");
      setState("sent");
    } catch (err) {
      setError((err as Error).message);
      setState("idle");
    }
  };

  const waMessage = waLink(
    `Hi Azzie, I've just left you a review on your website:\n\n${"\u{1F96A}".repeat(rating)} (${rating}/5)\n"${text.trim()}"\n\n${name.trim()}`
  );
  const avg = reviews?.length ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length : 0;
  const shown = hover || rating;

  return (
    <section id="reviews" className={tone === "cream" ? "bg-cream" : "bg-paper"}>
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-32">
        <div className="min-w-0">
          <p className="script text-3xl text-orange-deep">Reviews</p>
          <h2 className="display text-[clamp(2.6rem,6vw,5.5rem)]">Rate it in sandwiches.</h2>

          {reviews && reviews.length > 0 ? (
            <>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <SandwichRow value={avg} size="h-9 w-9" />
                <p className="display text-2xl">{avg.toFixed(1)} <span className="text-ink/50">from {reviews.length} {reviews.length === 1 ? "review" : "reviews"}</span></p>
              </div>
              <ul className="no-scrollbar mt-8 flex max-h-[560px] flex-col gap-3 overflow-y-auto pr-1" data-lenis-prevent>
                {reviews.map((r) => (
                  <li key={r.id} className="rounded-[1.6rem] bg-white p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="display text-xl">{r.name}</p>
                      <SandwichRow value={r.rating} size="h-5 w-5" />
                    </div>
                    <p className="mt-2 leading-relaxed text-ink/75">{r.text}</p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-[.12em] text-ink/35">{new Date(r.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>

        <div className="min-w-0 lg:self-start">
          <div className="rounded-[2.2rem] bg-ink p-6 text-cream sm:p-8">
            {state === "sent" ? (
              <div className="py-10 text-center">
                <Sparkle className="twinkle mx-auto h-10 w-10 text-orange" />
                <p className="display mt-4 text-4xl">Cheers for that.</p>
                <p className="mx-auto mt-3 max-w-xs text-cream/70">Azzie will give it a read and it&apos;ll show up here soon.</p>
                <a href={waMessage} target="_blank" rel="noopener" className="btn btn-wa mt-6 justify-center px-6 py-3">
                  <WhatsApp className="h-5 w-5" /> Send it to Azzie on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-6">
                <div>
                  <p className="script text-2xl text-orange">Leave a review</p>
                  <p className="mb-3 mt-1 text-sm font-bold uppercase tracking-[.18em] text-cream/50">How many sandwiches?</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2" onMouseLeave={() => setHover(0)}>
                    <div className="flex gap-1 text-cream/35" role="radiogroup" aria-label="Rating out of 5 sandwiches">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <button
                          key={i}
                          type="button"
                          role="radio"
                          aria-checked={rating === i}
                          aria-label={`${i} ${i === 1 ? "sandwich" : "sandwiches"}`}
                          onClick={() => setRating(i)}
                          onMouseEnter={() => setHover(i)}
                          className={`rounded-xl p-1 transition-transform duration-300 [transition-timing-function:var(--ease-out-back)] hover:scale-110 active:scale-95 ${i <= shown ? "scale-105" : ""}`}
                        >
                          <Sandwich on={i <= shown} className="h-11 w-11 sm:h-12 sm:w-12" />
                        </button>
                      ))}
                    </div>
                    <span className="display text-xl text-orange">{LABELS[shown]}</span>
                  </div>
                </div>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-bold uppercase tracking-[.18em] text-cream/50">Your name</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder="First name" className="w-full rounded-2xl border-2 border-cream/15 bg-cream/5 px-4 py-3 outline-none placeholder:text-cream/30 focus:border-orange" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-bold uppercase tracking-[.18em] text-cream/50">Your review</span>
                  <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={600} rows={4} placeholder="What did you have, and how was it?" className="w-full resize-none rounded-2xl border-2 border-cream/15 bg-cream/5 px-4 py-3 outline-none placeholder:text-cream/30 focus:border-orange" />
                </label>
                <input tabIndex={-1} autoComplete="off" aria-hidden value={trap} onChange={(e) => setTrap(e.target.value)} name="website" className="hidden" />
                {error && <p className="text-sm font-bold text-orange">{error}</p>}
                <p className="text-sm text-cream/50">Posting opens WhatsApp with your review ready to send to Azzie.</p>
                <button type="submit" disabled={state === "sending"} className="btn btn-orange w-full justify-center py-4 text-lg disabled:opacity-60">
                  {state === "sending" ? "Sending..." : "Post my review"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
