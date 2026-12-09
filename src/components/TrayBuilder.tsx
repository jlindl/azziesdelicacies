"use client";
import { useEffect, useMemo, useState } from "react";
import { CATERING, EVENT_TYPES, waLink } from "@/lib/data";
import { Minus, Plus, Sparkle, WhatsApp } from "./icons";

const MIN_GUESTS = 10;
const SLIDER_MAX = 300;
const MAX_GUESTS = 5000;
const clampGuests = (n: number) => Math.min(MAX_GUESTS, Math.max(MIN_GUESTS, Math.round(n)));
// +/- moves in 5s up to the slider's end, then in 25s for bigger events
const step = (g: number) => (g >= SLIDER_MAX ? 25 : 5);

export default function TrayBuilder() {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [guests, setGuests] = useState(40);
  const [guestsText, setGuestsText] = useState("40");
  useEffect(() => setGuestsText(String(guests)), [guests]);
  const [type, setType] = useState(EVENT_TYPES[1]);
  const [date, setDate] = useState("");
  const [budget, setBudget] = useState("");
  const [name, setName] = useState("");
  const [bump, setBump] = useState(0);

  const change = (id: string, d: number) => {
    setQty((q) => {
      const n = Math.max(0, (q[id] ?? 0) + d);
      const c = { ...q };
      if (n === 0) delete c[id];
      else c[id] = n;
      return c;
    });
    if (d > 0) setBump((b) => b + 1);
  };

  const picked = CATERING.filter((c) => qty[c.id]);
  const message = useMemo(() => {
    const lines = [
      `Hi Azzie, I'd like a catering quote${name ? ` (${name})` : ""}.`,
      `Event: ${type}`,
      `Date: ${date || "TBC"}`,
      `Guests: about ${guests}`,
      budget ? `Budget: £${budget.replace(/[^0-9.]/g, "")}` : "Budget: open",
      "",
      "My tray:",
      ...(picked.length ? picked.map((p) => `${qty[p.id]} x ${p.name} (${p.unit})`) : ["Not sure yet, help me pick"]),
    ];
    return lines.join("\n");
  }, [name, type, date, guests, budget, picked, qty]);

  const pill = (on: boolean) => `display rounded-full border-2 px-4 py-2 text-[15px] transition ${on ? "border-ink bg-ink text-cream" : "border-ink/15 bg-white hover:border-ink"}`;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
      {/* Controls */}
      <div className="min-w-0 space-y-8">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[.18em] text-ink/50">1. What's the occasion?</p>
          <div className="flex flex-wrap gap-2">
            {EVENT_TYPES.map((t) => (
              <button key={t} onClick={() => setType(t)} className={pill(type === t)}>{t}</button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-bold uppercase tracking-[.18em] text-ink/50">2. How many people?</p>
            <div className="flex items-center gap-1.5">
              <button onClick={() => setGuests((g) => Math.max(MIN_GUESTS, g - step(g - 1)))} disabled={guests <= MIN_GUESTS} className="grid h-9 w-9 place-items-center rounded-full bg-white transition disabled:opacity-30" aria-label="Fewer guests"><Minus className="h-3.5 w-3.5" /></button>
              <input
                inputMode="numeric"
                value={guestsText}
                onChange={(e) => setGuestsText(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))}
                onBlur={() => { const n = clampGuests(+guestsText || MIN_GUESTS); setGuests(n); setGuestsText(String(n)); }}
                onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
                aria-label="Number of guests"
                className="display w-[4.5ch] rounded-xl bg-transparent text-center text-4xl tabular-nums outline-none focus:bg-white"
              />
              <button onClick={() => setGuests((g) => clampGuests(g + step(g)))} disabled={guests >= MAX_GUESTS} className="grid h-9 w-9 place-items-center rounded-full bg-ink text-cream transition hover:scale-110 active:scale-95 disabled:opacity-30" aria-label="More guests"><Plus className="h-3.5 w-3.5" /></button>
            </div>
          </div>
          <input
            type="range"
            min={10}
            max={300}
            step={5}
            value={Math.min(guests, SLIDER_MAX)}
            onChange={(e) => setGuests(+e.target.value)}
            aria-label="Number of guests slider"
            className="h-3 w-full cursor-pointer appearance-none rounded-full bg-ink/10 accent-[#ff8a00] [&::-webkit-slider-thumb]:h-8 [&::-webkit-slider-thumb]:w-8 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-ink [&::-webkit-slider-thumb]:bg-orange"
            style={{ background: `linear-gradient(90deg, #ff8a00 ${((Math.min(guests, SLIDER_MAX) - 10) / (SLIDER_MAX - 10)) * 100}%, rgba(20,14,10,.1) 0)` }}
          />
          <p className="mt-2 text-sm text-ink/50">{guests >= SLIDER_MAX ? "Big one. Keep tapping + or type the number in." : `Over ${SLIDER_MAX}? Tap + or type the number in.`}</p>
        </div>

        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[.18em] text-ink/50">3. Fill your tray</p>
          <div className="sticky top-[78px] z-20 mb-3 flex items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-2 text-cream shadow-xl lg:hidden">
            <div className="flex -space-x-3">
              {picked.length === 0 ? <span className="grid h-10 w-10 place-items-center rounded-full bg-orange"><Sparkle className="h-4 w-4 text-ink" /></span> : picked.slice(0, 4).map((p) => (
                <span key={p.id + qty[p.id]} className="drop-in grid h-10 w-10 place-items-center overflow-hidden rounded-full border-2 border-ink bg-orange">
                  {p.img ? <img src={p.img} alt="" className="h-full w-full object-cover" /> : <span className="display text-sm text-ink">{p.name[0]}</span>}
                </span>
              ))}
            </div>
            <span className="display flex-1 text-[15px] leading-tight">{picked.length ? `${picked.reduce((a, p) => a + qty[p.id], 0)} in your tray` : "Your tray is empty"}</span>
            <a href="#tray-send" onClick={(e) => { e.preventDefault(); document.getElementById("tray-send")?.scrollIntoView({ behavior: "smooth", block: "center" }); }} className="display rounded-full bg-orange px-4 py-2 text-sm text-ink">Review</a>
          </div>
          <ul className="divide-y-2 divide-ink/5 overflow-hidden rounded-3xl bg-white">
            {CATERING.map((c) => (
              <li key={c.id} className="flex items-center gap-3 px-4 py-3">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-orange">
                  {c.img ? <img src={c.img} alt="" className="h-full w-full object-cover" loading="lazy" /> : <div className="display grid h-full place-items-center text-lg">{c.name[0]}</div>}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="display truncate text-[17px] leading-tight">{c.name}</p>
                  {c.note && <p className="text-xs text-ink/50">{c.note}</p>}
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => change(c.id, c.unit === "trays" ? -1 : -5)} disabled={!qty[c.id]} className="grid h-9 w-9 place-items-center rounded-full bg-cream transition disabled:opacity-30" aria-label={`Fewer ${c.name}`}><Minus className="h-3.5 w-3.5" /></button>
                  <span className="display w-8 text-center text-lg tabular-nums">{qty[c.id] ?? 0}</span>
                  <button onClick={() => change(c.id, c.unit === "trays" ? 1 : 5)} className="grid h-9 w-9 place-items-center rounded-full bg-ink text-cream transition hover:scale-110 active:scale-95" aria-label={`More ${c.name}`}><Plus className="h-3.5 w-3.5" /></button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="block">
            <span className="mb-1.5 block text-sm font-bold uppercase tracking-[.18em] text-ink/50">Date</span>
            <input type="date" lang="en-GB" value={date} onChange={(e) => setDate(e.target.value)} className="w-full min-w-0 rounded-2xl border-2 border-ink/15 bg-white px-4 py-3 outline-none focus:border-ink" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-bold uppercase tracking-[.18em] text-ink/50">Budget £</span>
            <input inputMode="numeric" placeholder="e.g. 300" value={budget} onChange={(e) => setBudget(e.target.value)} className="w-full min-w-0 rounded-2xl border-2 border-ink/15 bg-white px-4 py-3 outline-none focus:border-ink" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-bold uppercase tracking-[.18em] text-ink/50">Your name</span>
            <input placeholder="First name" value={name} onChange={(e) => setName(e.target.value)} className="w-full min-w-0 rounded-2xl border-2 border-ink/15 bg-white px-4 py-3 outline-none focus:border-ink" />
          </label>
        </div>
      </div>

      {/* The tray */}
      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div className="relative rounded-[2.5rem] bg-ink p-5 pb-6 text-cream shadow-[0_40px_80px_-30px_rgba(20,14,10,.6)] sm:p-7">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className="script text-2xl text-orange">Your tray</p>
              <p className="display text-3xl leading-none sm:text-4xl">{type} for {guests}</p>
            </div>
            <span key={bump} className="drop-in display grid h-16 w-16 shrink-0 place-items-center rounded-full bg-orange text-2xl text-ink">
              {picked.reduce((a, p) => a + qty[p.id], 0)}
            </span>
          </div>

          {/* Foil tray */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] p-3 sm:p-4" style={{ background: "linear-gradient(135deg,#f4f4f2 0%,#b9bbbd 22%,#eef0f1 45%,#a9acaf 70%,#e6e7e8 100%)", boxShadow: "inset 0 0 0 6px rgba(255,255,255,.55), inset 0 0 0 10px rgba(0,0,0,.08), inset 0 18px 30px rgba(0,0,0,.25)" }}>
            <div className="absolute inset-3 rounded-[1.1rem] opacity-40 sm:inset-4" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(0,0,0,.08) 0 2px, transparent 2px 22px)" }} />
            {picked.length === 0 ? (
              <div className="relative grid h-full place-items-center text-center text-ink/60">
                <div>
                  <Sparkle className="twinkle mx-auto h-8 w-8 text-orange" />
                  <p className="display mt-2 text-2xl text-ink/70">Empty tray</p>
                  <p className="text-sm">Tap + and watch it fill up</p>
                </div>
              </div>
            ) : (
              <div className={`relative grid h-full gap-2 ${picked.length <= 1 ? "grid-cols-1" : picked.length <= 4 ? "grid-cols-2" : "grid-cols-3"}`}>
                {picked.map((p, i) => (
                  <div key={p.id + qty[p.id]} className="drop-in relative overflow-hidden rounded-xl bg-orange shadow-lg" style={{ animationDelay: `${i * 30}ms` }}>
                    {p.img ? (
                      <img src={p.img} alt={p.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="grid h-full place-items-center p-2 text-center"><span className="display text-xl leading-none text-ink sm:text-2xl">{p.name}</span></div>
                    )}
                    <span className="display absolute left-2 top-2 rounded-full bg-ink px-2.5 py-0.5 text-sm text-cream">{qty[p.id]}</span>
                    {p.img && <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-2.5 pb-2 pt-6 text-[13px] font-bold leading-tight text-cream">{p.name}</span>}
                  </div>
                ))}
              </div>
            )}
          </div>

          <a id="tray-send" href={waLink(message)} target="_blank" rel="noopener" data-magnetic className="btn btn-wa mt-6 w-full justify-center py-4 text-lg">
            <WhatsApp className="h-6 w-6" /> Get my quote on WhatsApp
          </a>
          <p className="mt-3 text-center text-sm text-cream/60">Your tray goes straight to Azzie, who prices it to your headcount and budget.</p>
        </div>
      </div>
    </div>
  );
}
