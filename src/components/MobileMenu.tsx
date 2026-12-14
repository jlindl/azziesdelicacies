"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SOCIALS, WA_DISPLAY, waLink } from "@/lib/data";
import { Arrow, Close, Insta, TikTok, WhatsApp } from "./icons";

// Phone-only menu (hidden from md up, where the full nav shows).
// Rendered into <body> so the blurred nav bar (backdrop-filter) can't trap the fixed overlay inside it.
// Each link either scrolls to a section on this page (id) or goes to another page (href).
export type MenuLink = { label: string; id?: string; href?: string };

type Lenis = { stop: () => void; start: () => void };
const lenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;

export default function MobileMenu({ links, hello, onGo, tone = "dark" }: { links: MenuLink[]; hello: string; onGo?: (id: string) => void; tone?: "dark" | "light" }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) lenis()?.stop(); else lenis()?.start();
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const go = (l: MenuLink) => {
    setOpen(false);
    if (l.id && onGo) setTimeout(() => onGo(l.id!), 60);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className={`grid h-11 w-11 place-items-center rounded-full md:hidden ${tone === "dark" ? "bg-cream text-ink" : "bg-ink text-cream"}`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
      </button>

      {open && createPortal(
        <div className="fixed inset-0 z-[80] flex flex-col bg-orange md:hidden" role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent>
          <div className="flex items-center justify-between px-5 pt-5">
            <img src="/img/logo-on-orange.png" alt="Azzie's Delicacies" className="h-14 w-auto" />
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-cream transition hover:rotate-90">
              <Close className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 pt-6">
            <ul>
              {links.map((l, i) => (
                <li key={l.label} className="drop-in border-b-2 border-ink/15" style={{ animationDelay: `${i * 45}ms` }}>
                  {l.href ? (
                    <a href={l.href} onClick={() => setOpen(false)} className="display flex items-center justify-between py-4 text-4xl">
                      {l.label} <Arrow className="h-6 w-6" />
                    </a>
                  ) : (
                    <button onClick={() => go(l)} className="display flex w-full items-center justify-between py-4 text-left text-4xl">
                      {l.label} <Arrow className="h-6 w-6" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4 px-5 pb-8 pt-5" style={{ paddingBottom: "calc(2rem + env(safe-area-inset-bottom))" }}>
            <a href={waLink(hello)} target="_blank" rel="noopener" className="btn btn-wa w-full justify-center py-4 text-lg">
              <WhatsApp className="h-6 w-6" /> {WA_DISPLAY}
            </a>
            <div className="flex justify-center gap-3">
              <a href={SOCIALS.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-cream"><Insta className="h-5 w-5" /></a>
              <a href={SOCIALS.tiktok} target="_blank" rel="noopener" aria-label="TikTok" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-cream"><TikTok className="h-5 w-5" /></a>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
