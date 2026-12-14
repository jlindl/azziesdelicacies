"use client";
import { useCallback, useEffect, useState } from "react";
import { GALLERY, SOCIALS, WA_DISPLAY, reelUrl, waLink } from "@/lib/data";
import { Arrow, Close, Insta, Play, Sparkle, TikTok, WhatsApp } from "./icons";
import Reviews from "./Reviews";
import MobileMenu from "./MobileMenu";

const CATS = ["All", "Food", "Kitchen", "Events"] as const;
const HELLO = "Hi Azzie, I've just been looking at your food gallery and wanted to ask about an order.";

export default function Gallery() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = cat === "All" ? GALLERY : GALLERY.filter((g) => g.cat === cat);

  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    document.documentElement.style.overflow = open !== null ? "hidden" : "";
    const k = (e: KeyboardEvent) => {
      if (open === null) return;
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, step]);

  const cur = open !== null ? items[open] : null;

  return (
    <div className="min-h-screen bg-paper">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between rounded-full bg-ink/90 py-2 pl-3 pr-2 shadow-xl backdrop-blur-md sm:pl-5">
          <a href="/" aria-label="Azzie's Delicacies home"><img src="/img/logo-on-dark.png" alt="Azzie's Delicacies" className="h-11 w-auto" /></a>
          <div className="flex items-center gap-2">
            <a href="/" className="display hidden px-3 text-[17px] font-semibold text-cream hover:text-orange sm:block">Home</a>
            <a href={waLink(HELLO)} target="_blank" rel="noopener" aria-label="WhatsApp Azzie" className="btn btn-wa px-4 py-2.5"><WhatsApp className="h-5 w-5" /> <span className="hidden lg:inline">WhatsApp</span></a>
            <a href="/#menu" className="btn btn-orange px-4 py-2.5">Order <Arrow className="h-4 w-4" /></a>
            <MobileMenu
              hello={HELLO}
              onGo={(id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
              links={[
                { label: "Home", href: "/" },
                { label: "Menu", href: "/#menu" },
                { label: "Our story", href: "/#story" },
                { label: "Reviews", id: "reviews" },
                { label: "Catering", href: "/#catering" },
                { label: "Delivery & FAQs", href: "/#questions" },
              ]}
            />
          </div>
        </nav>
      </header>

      {/* Intro */}
      <section className="grain relative overflow-hidden bg-orange">
        <Sparkle className="twinkle absolute right-[10%] top-[30%] h-9 w-9 text-white" />
        <Sparkle className="twinkle absolute bottom-[18%] left-[52%] h-5 w-5 text-white [animation-delay:1s]" />
        <div className="relative mx-auto max-w-[1400px] px-5 pb-14 pt-32 sm:px-8 lg:pb-20 lg:pt-40">
          <p className="script text-[clamp(1.6rem,3vw,2.4rem)]">Straight from the kitchen</p>
          <h1 className="display text-[clamp(3.4rem,10vw,9rem)]">
            The <span className="text-white [text-shadow:0_6px_0_rgba(20,14,10,.9)]">food</span> gallery.
          </h1>
          <p className="mt-5 max-w-xl text-lg font-medium text-ink/80">Sandwiches, wings, wraps and the people eating them. Every photo here is from Azzie&apos;s own Instagram.</p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="font-bold text-ink/80">Want the videos?</span>
            <a href={SOCIALS.instagram} target="_blank" rel="noopener" className="btn bg-ink px-4 py-2 text-cream"><Insta className="h-5 w-5" /> Watch the reels</a>
            <a href={SOCIALS.tiktok} target="_blank" rel="noopener" className="btn bg-ink px-4 py-2 text-cream"><TikTok className="h-5 w-5" /> TikTok</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {CATS.map((c) => {
              const n = c === "All" ? GALLERY.length : GALLERY.filter((g) => g.cat === c).length;
              return (
                <button key={c} onClick={() => setCat(c)} className={`display rounded-full border-2 px-5 py-2.5 text-[17px] transition ${cat === c ? "border-ink bg-ink text-cream" : "border-ink/30 hover:border-ink"}`}>
                  {c === "Events" ? "Events & reactions" : c} <span className={cat === c ? "text-orange" : "text-ink/50"}>{n}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grid */}
      <main className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:py-20">
        <div key={cat} className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
          {items.map((g, i) => {
            const Tile = g.reel ? "a" : "button";
            return (
            <Tile
              key={g.src}
              {...(g.reel ? { href: reelUrl(g.reel), target: "_blank", rel: "noopener" } : { onClick: () => setOpen(i) })}
              className="drop-in group relative mb-3 block w-full overflow-hidden rounded-[1.4rem] bg-ink text-left sm:mb-4"
              style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}
              aria-label={g.reel ? `Watch the reel on Instagram: ${g.alt}` : `Open photo: ${g.alt}`}
            >
              <img src={g.src} alt={g.alt} loading={i < 6 ? "eager" : "lazy"} className="w-full transition-transform duration-[1.1s] [transition-timing-function:var(--ease-expo)] group-hover:scale-[1.06]" />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute left-3 top-3 rounded-full bg-paper/95 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-[.12em] text-ink">{g.cat === "Events" ? "Events" : g.cat}</span>
              {g.reel && (
                <span className="pointer-events-none absolute inset-0 grid place-items-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-orange text-ink shadow-xl transition-transform duration-500 group-hover:scale-110"><Play className="ml-0.5 h-6 w-6" /></span>
                </span>
              )}
              {g.caption && <span className="script absolute inset-x-3 bottom-3 translate-y-2 text-xl leading-tight text-orange opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">“{g.caption}”</span>}
            </Tile>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 grid gap-6 overflow-hidden rounded-[2.2rem] bg-ink p-8 text-cream sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="script text-3xl text-orange">Hungry now?</p>
            <h2 className="display text-[clamp(2.4rem,5vw,4.4rem)]">Order today or build a tray for your event.</h2>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a href="/#menu" className="btn btn-orange px-7 py-4 text-lg">See the menu <Arrow className="h-5 w-5" /></a>
            <a href="/#catering" className="btn btn-ghost px-7 py-[14px] text-lg text-cream hover:bg-cream hover:text-ink">Plan an event</a>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-ink/70">
          <span>More on his socials:</span>
          <a href={SOCIALS.instagram} target="_blank" rel="noopener" className="btn bg-ink px-4 py-2 text-cream"><Insta className="h-5 w-5" /> Instagram</a>
          <a href={SOCIALS.tiktok} target="_blank" rel="noopener" className="btn bg-ink px-4 py-2 text-cream"><TikTok className="h-5 w-5" /> TikTok</a>
        </div>
      </main>

      <Reviews tone="cream" />

      <footer className="bg-ink pb-28 text-cream lg:pb-0">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
          <img src="/img/logo-on-dark.png" alt="Azzie's Delicacies" className="w-40" />
          <a href={waLink(HELLO)} target="_blank" rel="noopener" className="flex items-center gap-2 text-cream/80 hover:text-orange"><WhatsApp className="h-5 w-5" /> {WA_DISPLAY}</a>
          <p className="text-xs text-cream/40">© 2026 Azzie&apos;s Delicacies. Homemade with love.</p>
        </div>
      </footer>

      {/* Mobile bar */}
      <div className="fixed inset-x-3 bottom-3 z-40 flex items-center gap-2 rounded-full bg-ink/95 p-2 shadow-2xl backdrop-blur-md lg:hidden">
        <a href={waLink(HELLO)} target="_blank" rel="noopener" aria-label="WhatsApp Azzie" className="btn btn-wa grid h-16 w-16 shrink-0 place-items-center p-0 !shadow-none" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}><WhatsApp className="h-8 w-8" /></a>
        <a href="/#menu" className="btn btn-orange h-16 flex-1 justify-center text-2xl !shadow-none">Order now <Arrow className="h-5 w-5" /></a>
      </div>

      {/* Lightbox */}
      {cur && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm" role="dialog" aria-label={cur.alt} onClick={() => setOpen(null)}>
          <button onClick={() => setOpen(null)} className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-cream text-ink transition hover:rotate-90" aria-label="Close"><Close className="h-5 w-5" /></button>
          <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute bottom-24 left-[calc(50%-3.5rem)] grid h-12 w-12 rotate-180 place-items-center rounded-full bg-orange text-ink sm:bottom-auto sm:left-6 sm:top-1/2 sm:-translate-y-1/2" aria-label="Previous photo"><Arrow className="h-5 w-5" /></button>
          <button onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute bottom-24 right-[calc(50%-3.5rem)] grid h-12 w-12 place-items-center rounded-full bg-orange text-ink sm:bottom-auto sm:right-6 sm:top-1/2 sm:-translate-y-1/2" aria-label="Next photo"><Arrow className="h-5 w-5" /></button>
          <figure key={cur.src} className="drop-in flex max-h-full max-w-[min(92vw,900px)] flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img src={cur.src} alt={cur.alt} className="max-h-[62vh] w-auto sm:max-h-[78vh] rounded-[1.4rem] object-contain" />
            <figcaption className="mt-4 text-center text-cream">
              {cur.caption ? <span className="script block text-2xl text-orange">“{cur.caption}”</span> : <span className="block text-cream/80">{cur.alt}</span>}
              <span className="mt-1 block text-xs font-bold uppercase tracking-[.14em] text-cream/40">{(open ?? 0) + 1} / {items.length}</span>
              <span className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <a href={cur.reel ? reelUrl(cur.reel) : SOCIALS.instagram} target="_blank" rel="noopener" className="btn btn-orange px-5 py-2.5">
                  {cur.reel ? <><Play className="h-4 w-4" /> Watch the reel</> : <><Insta className="h-4 w-4" /> Watch on Instagram</>}
                </a>
                <a href={SOCIALS.tiktok} target="_blank" rel="noopener" className="btn bg-cream px-5 py-2.5 text-ink"><TikTok className="h-4 w-4" /> TikTok</a>
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
