"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { BasketProvider, useBasket } from "./store";
import Basket from "./Basket";
import TrayBuilder from "./TrayBuilder";
import MobileMenu from "./MobileMenu";
import Reviews from "./Reviews";
import { EVENTS_CATERED, MENU, REACTIONS, SOCIALS, WA_DISPLAY, money, reelUrl, waLink } from "@/lib/data";
import { Arrow, Bag, Facebook, Insta, Play, Plus, Sparkle, TikTok, WhatsApp } from "./icons";

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const HELLO = "Hi Azzie, I found you on your website and wanted to ask about an order.";

export default function Site() {
  return (
    <BasketProvider>
      <Page />
      <Basket />
    </BasketProvider>
  );
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const l = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (l) l.scrollTo(el, { offset: -20, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

function Page() {
  const root = useRef<HTMLDivElement>(null);

  useIso(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis!.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (reduce) return;
      const mm = gsap.matchMedia();

      // Hero intro
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero-word", { yPercent: 115, rotate: 6, duration: 1.3, stagger: 0.07 })
        .from(".hero-script", { opacity: 0, y: 20, rotate: -8, duration: 1 }, 0.25)
        .from(".hero-card", { y: 140, rotate: 18, scale: 0.8, opacity: 0, duration: 1.6, ease: "back.out(1.3)" }, 0.15)
        .from(".hero-fade", { opacity: 0, y: 24, duration: 1, stagger: 0.08 }, 0.6)
        .from(".hero-spark", { scale: 0, rotate: -90, duration: 1, stagger: 0.1, ease: "back.out(2)" }, 0.8);

      // Hero scroll: card drifts and turns, headline lifts
      gsap.to(".hero-card", { yPercent: 18, rotate: -9, scale: 0.92, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hero-copy", { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

      // Section headings
      gsap.utils.toArray<HTMLElement>(".rise").forEach((el) =>
        gsap.from(el.querySelectorAll(".rise-w"), { yPercent: 110, rotate: 4, duration: 1.1, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: el, start: "top 85%" } })
      );
      gsap.utils.toArray<HTMLElement>(".fade-up").forEach((el) =>
        gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } })
      );

      // Menu cards
      ScrollTrigger.batch(".menu-card", {
        start: "top 88%",
        onEnter: (b) => gsap.fromTo(b, { y: 90, rotate: (i) => (i % 2 ? 3 : -3), opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 1.2, ease: "expo.out", stagger: 0.09, overwrite: true }),
      });
      gsap.set(".menu-card", { opacity: 0 });

      // Verdict: horizontal passage on desktop
      mm.add("(min-width: 1024px)", () => {
        const track = document.querySelector<HTMLElement>(".verdict-track");
        if (!track) return;
        const dist = () => track.scrollWidth - window.innerWidth + 80;
        gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: ".verdict", start: "top top", end: () => "+=" + dist(), scrub: 0.7, pin: true, invalidateOnRefresh: true } });
      });

      // Final CTA swell
      gsap.fromTo(".final-word", { scale: 0.7, yPercent: 30 }, { scale: 1, yPercent: 0, ease: "none", stagger: 0.05, scrollTrigger: { trigger: ".final", start: "top 90%", end: "top 25%", scrub: true } });
      gsap.fromTo(".final-logo", { rotate: -14 }, { rotate: 10, ease: "none", scrollTrigger: { trigger: ".final", start: "top bottom", end: "bottom top", scrub: 1 } });
    }, root);

    // Magnetic buttons
    const mags = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const off: (() => void)[] = [];
    if (!reduce && window.matchMedia("(pointer: fine)").matches) {
      mags.forEach((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1,0.4)" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1,0.4)" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * 0.28);
          yTo((e.clientY - r.top - r.height / 2) * 0.35);
        };
        const leave = () => { xTo(0); yTo(0); };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        off.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });
      // Hero card follows the cursor a touch
      const card = document.querySelector<HTMLElement>(".hero-card-inner");
      const hero = document.querySelector<HTMLElement>(".hero");
      if (card && hero) {
        const rx = gsap.quickTo(card, "rotateY", { duration: 0.9, ease: "power3.out" });
        const ry = gsap.quickTo(card, "rotateX", { duration: 0.9, ease: "power3.out" });
        const m = (e: PointerEvent) => { rx((e.clientX / innerWidth - 0.5) * 14); ry(-(e.clientY / innerHeight - 0.5) * 10); };
        hero.addEventListener("pointermove", m);
        off.push(() => hero.removeEventListener("pointermove", m));
      }
    }

    const fontsReady = document.fonts?.ready.then(() => ScrollTrigger.refresh());
    void fontsReady;

    return () => {
      off.forEach((f) => f());
      ctx.revert();
      lenis?.destroy();
    };
  }, []);

  return (
    <div ref={root}>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Menu />
        <Story />
        <Verdict />
        <Reviews tone="paper" />
        <Catering />
        <Questions />
        <Final />
      </main>
      <Footer />
      <MobileBar />
    </div>
  );
}

/* ---------------- Nav ---------------- */
function Nav() {
  const { count, setOpen, lastAdded } = useBasket();
  const [scrolled, setScrolled] = useState(false);
  const [pop, setPop] = useState(0);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { if (lastAdded) setPop((p) => p + 1); }, [lastAdded]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav className={`mx-auto flex max-w-[1400px] items-center justify-between rounded-full pl-3 pr-2 transition-all duration-500 sm:pl-5 ${scrolled ? "bg-ink/90 py-2 shadow-xl backdrop-blur-md" : "bg-transparent py-3"}`}>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Azzie's Delicacies home" className="shrink-0">
          <img src={scrolled ? "/img/logo-on-dark.png" : "/img/logo-on-orange.png"} alt="Azzie's Delicacies" className={`w-auto transition-all duration-500 ${scrolled ? "h-11" : "h-14 sm:h-16"}`} />
        </button>
        <div className={`hidden items-center gap-8 md:flex ${scrolled ? "text-cream" : "text-ink"}`}>
          {[["menu", "Menu"], ["story", "Story"], ["catering", "Catering"], ["questions", "Delivery"]].map(([id, l]) => (
            <button key={id} onClick={() => scrollToId(id)} className="display group relative text-[17px] font-semibold">
              {l}
              <span className="absolute -bottom-1 left-0 h-[3px] w-full origin-left scale-x-0 rounded-full bg-current transition-transform duration-500 group-hover:scale-x-100" />
            </button>
          ))}
          <a href="/gallery" className="display group relative text-[17px] font-semibold">
            Gallery
            <span className="absolute -bottom-1 left-0 h-[3px] w-full origin-left scale-x-0 rounded-full bg-current transition-transform duration-500 group-hover:scale-x-100" />
          </a>
        </div>
        <div className="flex items-center gap-2">
          <a href={waLink(HELLO)} target="_blank" rel="noopener" aria-label="WhatsApp Azzie" className="btn btn-wa hidden px-4 py-2.5 sm:inline-flex">
            <WhatsApp className="h-5 w-5" /> <span className="hidden lg:inline">WhatsApp</span>
          </a>
          <button onClick={() => setOpen(true)} className={`btn relative px-4 py-2.5 ${scrolled ? "btn-orange" : "btn-ink"}`} aria-label={`Open basket, ${count} items`}>
            <Bag className="h-5 w-5" /> <span className="hidden sm:inline">Order</span>
            {count > 0 && <span key={pop} className="drop-in display absolute -right-1 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-sauce px-1 text-sm text-white">{count}</span>}
          </button>
          <MobileMenu
            hello={HELLO}
            tone={scrolled ? "dark" : "light"}
            onGo={scrollToId}
            links={[
              { label: "Menu", id: "menu" },
              { label: "Our story", id: "story" },
              { label: "Reviews", id: "reviews" },
              { label: "Catering", id: "catering" },
              { label: "Delivery & FAQs", id: "questions" },
              { label: "Gallery", href: "/gallery" },
            ]}
          />
        </div>
      </nav>
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  const line = (t: string, cls = "") => (
    <span className={`block overflow-hidden pb-[0.06em] ${cls}`}>
      {t.split(" ").map((w, i) => (
        <span key={i}><span className="hero-word inline-block">{w}</span>{" "}</span>
      ))}
    </span>
  );
  return (
    <section className="hero grain relative min-h-[100svh] overflow-hidden bg-orange">
      <Sparkle className="hero-spark twinkle absolute left-[6%] top-[22%] h-6 w-6 text-white" />
      <Sparkle className="hero-spark twinkle absolute right-[8%] top-[16%] h-9 w-9 text-white [animation-delay:.8s]" />
      <Sparkle className="hero-spark twinkle absolute bottom-[14%] left-[46%] h-7 w-7 text-white [animation-delay:1.4s]" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1400px] items-center gap-6 px-5 pb-28 pt-24 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-10 lg:pb-16">
        <div className="hero-copy relative z-10">
          <p className="hero-script script mb-2 text-[clamp(1.6rem,3vw,2.6rem)] text-ink">Bon appétit,</p>
          <h1 className="display text-[clamp(3.1rem,8.6vw,8.4rem)] text-ink">
            {line("Proper halal")}
            {line("chicken sandwiches,")}
            {line("made in MK.", "text-white [text-shadow:0_6px_0_rgba(20,14,10,.9)]")}
          </h1>
          <div className="hero-fade relative mt-6 overflow-hidden rounded-[1.6rem] border-4 border-ink shadow-[0_20px_40px_-20px_rgba(20,14,10,.7)] lg:hidden">
            <img src="/img/panini.webp" alt="Chicken panini with slaw, pressed with grill marks" className="aspect-[16/9] w-full object-cover" fetchPriority="high" />
            <span className="display absolute bottom-3 right-3 rounded-full bg-orange px-3 py-1 text-lg text-ink">Da Regular Degula {money(6.45)}</span>
          </div>
          <p className="hero-fade mt-6 max-w-xl text-[clamp(1.05rem,1.4vw,1.25rem)] font-medium leading-relaxed text-ink/80">
            Homemade with love by Azzie in Milton Keynes. Grab a couple for lunch, or let him cater your whole event.
          </p>
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-3">
            <button data-magnetic onClick={() => scrollToId("menu")} className="btn btn-ink px-7 py-4 text-lg">
              Order now <Arrow className="h-5 w-5" />
            </button>
            <button data-magnetic onClick={() => scrollToId("catering")} className="btn btn-ghost px-7 py-[14px] text-lg text-ink hover:bg-ink hover:text-orange">
              Plan an event
            </button>
            <a href={waLink(HELLO)} target="_blank" rel="noopener" className="hero-fade display ml-1 flex items-center gap-2 text-lg font-semibold text-ink underline decoration-2 underline-offset-4">
              <WhatsApp className="h-6 w-6" /> {WA_DISPLAY}
            </a>
          </div>
          <ul className="hero-fade mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold uppercase tracking-[.14em] text-ink/75">
            <li className="flex items-center gap-2"><Sparkle className="h-3 w-3" /> Halal</li>
            <li className="flex items-center gap-2"><Sparkle className="h-3 w-3" /> Local delivery by Azzie</li>
            <li className="flex items-center gap-2"><Sparkle className="h-3 w-3" /> Events big and small</li>
          </ul>
        </div>

        <div className="hero-card relative mx-auto hidden w-full max-w-[520px] lg:block [perspective:1200px] lg:max-w-none">
          <div className="hero-card-inner relative rotate-[5deg] rounded-[2.2rem] bg-ink p-3 shadow-[0_50px_90px_-30px_rgba(20,14,10,.75)] [transform-style:preserve-3d]">
            <div className="relative overflow-hidden rounded-[1.7rem]">
              <img src="/img/panini.webp" alt="Chicken panini with slaw, pressed with grill marks" className="aspect-[5/4] w-full object-cover lg:aspect-[4/5]" fetchPriority="high" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/85 via-ink/30 to-transparent p-5 pt-20 text-cream">
                <div>
                  <p className="script text-xl text-orange">Da Regular Degula</p>
                  <p className="display text-2xl">Crispy panini</p>
                </div>
                <span className="display rounded-full bg-orange px-4 py-1.5 text-xl text-ink">{money(6.45)}</span>
              </div>
            </div>
            <div className="absolute -left-6 -top-6 grid h-28 w-28 place-items-center rounded-full bg-white text-ink shadow-xl sm:h-32 sm:w-32" style={{ transform: "translateZ(60px) rotate(-12deg)" }}>
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_16s_linear_infinite]">
                <defs><path id="c" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" /></defs>
                <text className="fill-ink" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11.5, letterSpacing: 2.4 }}><textPath href="#c">HALAL ✦ HOMEMADE ✦ HALAL ✦ HOMEMADE ✦</textPath></text>
              </svg>
              <Sparkle className="h-8 w-8 text-orange" />
            </div>
          </div>
        </div>
      </div>
      <button onClick={() => scrollToId("menu")} className="hero-fade absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-ink/70 lg:flex">
        See the menu
        <span className="grid h-10 w-6 justify-center rounded-full border-2 border-ink/60 pt-1.5"><span className="h-2 w-1 animate-bounce rounded-full bg-ink/70" /></span>
      </button>
    </section>
  );
}

function Ticker() {
  const items = ["Halal", "Homemade with love", "Milton Keynes", "Catering", "Sandwiches", "Wings", "Bagels", "Paninis"];
  const row = items.map((t, i) => (
    <span key={i} className="display flex items-center gap-6 px-6 text-[clamp(1.6rem,3vw,2.6rem)]">
      {t} <Sparkle className="h-5 w-5 text-orange" />
    </span>
  ));
  return (
    <div className="relative z-10 -mt-1 overflow-hidden bg-ink py-4 text-cream" aria-hidden>
      <div className="marquee">{row}{row}</div>
    </div>
  );
}

function Rise({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span className={`rise block ${className}`}>
      {children.split("\n").map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          {l.split(" ").map((w, j) => <span key={j}><span className="rise-w inline-block">{w}</span>{" "}</span>)}
        </span>
      ))}
    </span>
  );
}

/* ---------------- Menu ---------------- */
function Menu() {
  const { add, basket } = useBasket();
  return (
    <section id="menu" className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:py-36">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
        <div>
          <p className="script fade-up text-3xl text-orange-deep">The menu</p>
          <h2 className="display text-[clamp(2.8rem,7vw,6.5rem)]"><Rise>{"Tap what you want.\nThat's the order."}</Rise></h2>
        </div>
        <p className="fade-up max-w-sm text-lg text-ink/70">Made fresh by Azzie. Pay by card, then it's delivered locally or ready to collect.</p>
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[.14em] text-ink/50 sm:hidden">Swipe for more <Arrow className="h-4 w-4" /></p>
      </div>

      <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 scroll-px-5 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-6">
        {MENU.map((m, i) => {
          const big = i < 2;
          const q = basket[m.id] ?? 0;
          return (
            <article key={m.id} className={`menu-card card-lift group relative flex w-[80vw] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-[2rem] sm:w-auto sm:max-w-none ${m.img ? "bg-white" : "bg-orange"} ${big ? "lg:col-span-3" : "lg:col-span-2"}`}>
              {m.img ? (
                <div className={`relative overflow-hidden aspect-[4/3] ${big ? "sm:aspect-[16/11]" : ""}`}>
                  <img src={m.img} alt={m.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] [transition-timing-function:var(--ease-expo)] group-hover:scale-[1.07]" style={{ objectPosition: m.imgPos }} />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold uppercase tracking-[.14em]">{m.tag}</span>
                </div>
              ) : (
                <div className="grain relative grid aspect-[4/3] place-items-center overflow-hidden px-6 text-center">
                  <Sparkle className="twinkle absolute right-6 top-6 h-7 w-7 text-white" />
                  <Sparkle className="twinkle absolute bottom-8 left-7 h-4 w-4 text-white [animation-delay:1s]" />
                  <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-xs font-extrabold uppercase tracking-[.14em] text-cream">{m.tag}</span>
                  <p className="display text-[clamp(2.6rem,4.4vw,4rem)] leading-[.85] text-ink transition-transform duration-700 [transition-timing-function:var(--ease-out-back)] group-hover:-rotate-3 group-hover:scale-105">{m.name}</p>
                  <p className="absolute inset-x-0 bottom-5 text-sm font-extrabold uppercase tracking-[.16em] text-ink/70">Image coming soon</p>
                </div>
              )}
              <div className={`flex flex-1 flex-col p-6 ${m.img ? "" : "bg-white"}`}>
                <h3 className="display text-[1.9rem] leading-none">{m.name}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink/70">{m.desc}</p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="display text-3xl">{money(m.price)}</span>
                  <button onClick={() => add(m.id)} className="btn btn-ink py-3 pl-5 pr-4 text-base" aria-label={`Add ${m.name} to order`}>
                    {q > 0 ? <>{q} in order</> : <>Add</>} <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
        <article className="menu-card relative flex w-[80vw] max-w-[340px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[2rem] bg-ink p-7 text-cream sm:w-auto sm:max-w-none lg:col-span-2">
          <div>
            <p className="script text-2xl text-orange">Feeding a crowd?</p>
            <p className="display mt-2 text-4xl leading-[.95]">Wings and chicken trays for events.</p>
          </div>
          <button onClick={() => scrollToId("catering")} className="btn btn-orange mt-8 self-start px-6 py-3.5 text-base">
            Build your tray <Arrow className="h-4 w-4" />
          </button>
        </article>
      </div>
    </section>
  );
}

/* ---------------- Story ---------------- */
function Story() {
  const text =
    "5 February 2025. A study room. A friend asks to buy the sandwich Azzie was eating for lunch, for £1. He started the business with £5, made a loss for weeks, and kept going. Now he caters church events, school events and youth days.";
  return (
    <section id="story" className="story grain relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:py-32">
        <div className="relative z-10">
          <p className="script text-3xl text-orange">How it started</p>
          <p className="story-text fade-up display mt-6 text-[clamp(2rem,3.9vw,3.7rem)] leading-[1.02]">
            {text.split(" ").map((w, i) => (
              <span key={i} style={{ color: /£|2025/.test(w) ? "#ff8a00" : undefined }}>{w} </span>
            ))}
          </p>
          <div className="mt-10 flex flex-wrap gap-2">
            {EVENTS_CATERED.map((e) => (
              <span key={e} className="rounded-full border-2 border-cream/20 px-4 py-2 text-sm font-bold">{e}</span>
            ))}
          </div>
          <p className="mt-6 text-sm text-cream/50">In his words: “I genuinely love what I do.”</p>
        </div>
        <div className="relative h-[460px] sm:h-[560px] lg:h-[620px]">
          <figure className="fade-up absolute left-0 top-0 w-[72%] -rotate-3 overflow-hidden rounded-[2rem] border-[6px] border-cream shadow-2xl">
            <img src="/img/kitchen.webp" alt="Azzie frying dough in a kitchen" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-cream px-3 py-1 text-xs font-extrabold uppercase tracking-[.14em] text-ink">In the kitchen</figcaption>
          </figure>
          <figure className="fade-up absolute bottom-0 right-0 w-[60%] rotate-2 overflow-hidden rounded-[2rem] border-[6px] border-orange shadow-2xl">
            <img src="/img/event-serving.webp" alt="Boxed sandwiches being handed out at an event" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-orange px-3 py-1 text-xs font-extrabold uppercase tracking-[.14em] text-ink">At the event</figcaption>
          </figure>
          <div className="absolute -right-2 top-6 hidden rotate-6 rounded-[1.4rem] bg-orange px-5 py-3 text-ink shadow-xl lg:block">
            <p className="text-xs font-extrabold uppercase tracking-[.16em]">Started with</p>
            <p className="display text-6xl leading-none">£5</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Verdict ---------------- */
function Verdict() {
  return (
    <section className="verdict relative overflow-hidden bg-cream">
      <div className="flex min-h-[100svh] flex-col justify-center py-24 lg:py-0">
        <div className="mx-auto mb-12 flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-6 px-5 sm:px-8">
          <div>
            <p className="script fade-up text-3xl text-orange-deep">The verdict</p>
            <h2 className="display text-[clamp(2.8rem,7vw,6.5rem)]"><Rise>{"One bite.\nThen this face."}</Rise></h2>
          </div>
          <div className="fade-up flex items-center gap-4">
            <div className="rounded-[1.4rem] bg-ink px-5 py-3 text-cream">
              <p className="display text-4xl leading-none text-orange">5,000+</p>
              <p className="text-xs font-bold uppercase tracking-[.14em]">likes on TikTok</p>
            </div>
            <a href={SOCIALS.tiktok} target="_blank" rel="noopener" className="grid h-14 w-14 place-items-center rounded-full bg-ink text-cream transition hover:scale-110" aria-label="TikTok"><TikTok className="h-6 w-6" /></a>
            <a href={SOCIALS.instagram} target="_blank" rel="noopener" className="grid h-14 w-14 place-items-center rounded-full bg-ink text-cream transition hover:scale-110" aria-label="Instagram"><Insta className="h-6 w-6" /></a>
          </div>
        </div>
        <div className="no-scrollbar overflow-x-auto lg:overflow-visible">
          <div className="verdict-track flex w-max gap-5 px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-1400px)/2+2rem))]">
            {REACTIONS.map((r, i) => (
              <a key={i} href={r.reel ? reelUrl(r.reel) : SOCIALS.instagram} target="_blank" rel="noopener" aria-label={`Watch the reel on Instagram: ${r.quote}`} className={`card-lift group relative w-[72vw] max-w-[330px] shrink-0 overflow-hidden rounded-[2rem] bg-ink sm:w-[330px] ${i % 2 ? "lg:translate-y-10" : ""}`}>
                <img src={r.img} alt={`Customer reaction: ${r.quote}`} loading="lazy" className="aspect-[9/16] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold tracking-[.06em] text-cream backdrop-blur">{r.by}</span>
                <span className="pointer-events-none absolute inset-0 grid place-items-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-orange text-ink shadow-xl transition-transform duration-500 group-hover:scale-110"><Play className="ml-1 h-7 w-7" /></span>
                </span>
                <span className="absolute inset-x-4 bottom-4 flex items-center justify-center gap-2 rounded-full bg-ink/80 py-2 text-sm font-bold text-cream backdrop-blur"><Insta className="h-4 w-4" /> Watch on Instagram</span>
              </a>
            ))}
            <div className="flex w-[72vw] max-w-[330px] shrink-0 flex-col justify-center rounded-[2rem] bg-orange p-7 sm:w-[330px]">
              <p className="display text-5xl leading-[.9]">Your turn.</p>
              <p className="mt-3 text-ink/75">See if you pull the same face.</p>
              <button onClick={() => scrollToId("menu")} className="btn btn-ink mt-6 self-start px-6 py-3.5">Order now <Arrow className="h-4 w-4" /></button>
              <a href="/gallery" className="display mt-4 self-start text-lg font-semibold underline decoration-2 underline-offset-4">See the food gallery</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Catering ---------------- */
function Catering() {
  return (
    <section id="catering" className="relative bg-paper">
      <div className="relative overflow-hidden">
        <img src="/img/wings-tray.webp" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/55 to-paper" />
        <div className="relative mx-auto max-w-[1400px] px-5 pb-16 pt-28 text-cream sm:px-8 lg:pt-40">
          <p className="script fade-up text-3xl text-orange">Catering</p>
          <h2 className="display max-w-5xl text-[clamp(2.8rem,7.5vw,7rem)]"><Rise>{"Build your tray.\nAzzie does the rest."}</Rise></h2>
          <p className="fade-up mt-6 max-w-xl text-lg text-cream/80">Birthdays, church events, school events, work dos. Pick what you want and how many, and your tray lands in Azzie&apos;s WhatsApp for a quote.</p>
        </div>
      </div>
      <div className="mx-auto max-w-[1400px] px-5 pb-24 sm:px-8 lg:pb-36">
        <TrayBuilder />
      </div>
    </section>
  );
}

/* ---------------- Questions ---------------- */
function Questions() {
  const qs = [
    { q: "Is it halal?", a: "Yes. Azzie's food is halal." },
    { q: "Where do you deliver?", a: "Azzie delivers personally around Milton Keynes and the surrounding areas. Not sure if you're covered? Drop him a WhatsApp." },
    { q: "What about allergies?", a: "Add them in the order notes, or message Azzie before you order, so Azzie can check it with you before he cooks." },
    { q: "How is catering priced?", a: "It depends on your headcount and what's on the tray. Build your tray above and Azzie comes back with a quote that fits your budget." },
    { q: "Can I collect instead?", a: "Yes. Choose collect at checkout and Azzie will confirm when it's ready." },
  ];
  const [open, setOpen] = useState(0);
  return (
    <section id="questions" className="bg-cream">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:py-32">
        <div>
          <p className="script fade-up text-3xl text-orange-deep">Good to know</p>
          <h2 className="display text-[clamp(2.6rem,5.5vw,5rem)]"><Rise>{"Before you\norder"}</Rise></h2>
          <div className="fade-up mt-8 overflow-hidden rounded-[2rem] bg-ink p-2">
            <img src="/img/glazed-wings.webp" alt="Sticky glazed chicken" loading="lazy" className="aspect-[16/10] w-full rounded-[1.6rem] object-cover" />
          </div>
        </div>
        <ul className="space-y-3 self-center">
          {qs.map((x, i) => (
            <li key={i} className={`overflow-hidden rounded-[1.6rem] transition-colors duration-500 ${open === i ? "bg-ink text-cream" : "bg-white"}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left" aria-expanded={open === i}>
                <span className="display text-2xl sm:text-3xl">{x.q}</span>
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-transform duration-500 ${open === i ? "rotate-45 bg-orange text-ink" : "bg-cream"}`}><Plus className="h-4 w-4" /></span>
              </button>
              <div className={`grid transition-all duration-500 [transition-timing-function:var(--ease-expo)] ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden px-6 text-lg leading-relaxed text-cream/80"><span className="block pb-6">{x.a}</span></p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Final ---------------- */
function Final() {
  return (
    <section className="final grain relative overflow-hidden bg-orange">
      <Sparkle className="twinkle absolute left-[10%] top-[18%] h-10 w-10 text-white" />
      <Sparkle className="twinkle absolute bottom-[20%] right-[12%] h-8 w-8 text-white [animation-delay:1s]" />
      <div className="mx-auto flex min-h-[90svh] max-w-[1400px] flex-col items-center justify-center px-5 py-28 text-center sm:px-8">
        <img src="/img/logo-on-orange.png" alt="" aria-hidden className="final-logo mb-8 w-32 sm:w-40" />
        <h2 className="display text-[clamp(4.2rem,15vw,15rem)] leading-[.82]">
          <span className="final-word inline-block">Hungry</span>{" "}
          <span className="final-word inline-block text-white [text-shadow:0_8px_0_rgba(20,14,10,.9)]">yet?</span>
        </h2>
        <p className="mt-8 max-w-lg text-xl font-medium text-ink/80">Order for today, or build a tray for your next event.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <button data-magnetic onClick={() => scrollToId("menu")} className="btn btn-ink px-8 py-5 text-xl">Order now <Arrow className="h-5 w-5" /></button>
          <a data-magnetic href={waLink(HELLO)} target="_blank" rel="noopener" className="btn btn-wa px-8 py-5 text-xl"><WhatsApp className="h-6 w-6" /> WhatsApp Azzie</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink pb-28 text-cream lg:pb-0">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between">
        <img src="/img/logo-on-dark.png" alt="Azzie's Delicacies" className="w-44" />
        <div className="space-y-2 text-cream/80">
          <p className="display text-2xl text-cream">Milton Keynes and nearby</p>
          <a href="/gallery" className="block hover:text-orange">Food gallery</a>
          <a href={waLink(HELLO)} target="_blank" rel="noopener" className="flex items-center gap-2 hover:text-orange"><WhatsApp className="h-5 w-5" /> {WA_DISPLAY}</a>
        </div>
        <div className="flex gap-3">
          {[[SOCIALS.instagram, Insta, "Instagram"], [SOCIALS.tiktok, TikTok, "TikTok"], [SOCIALS.facebook, Facebook, "Facebook"]].map(([href, I, l]) => {
            const Icon = I as typeof Insta;
            return (
              <a key={l as string} href={href as string} target="_blank" rel="noopener" aria-label={l as string} className="grid h-12 w-12 place-items-center rounded-full bg-cream/10 transition hover:bg-orange hover:text-ink">
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>
      </div>
      <div className="border-t border-cream/10 px-5 py-5 text-center text-xs text-cream/40">© 2026 Azzie&apos;s Delicacies. Homemade with love.</div>
    </footer>
  );
}

/* ---------------- Mobile bar ---------------- */
function MobileBar() {
  const { count, total, setOpen } = useBasket();
  return (
    <div className="fixed inset-x-3 z-40 flex items-center gap-2 rounded-full bg-ink/95 p-2 shadow-2xl backdrop-blur-md lg:hidden" style={{ bottom: "calc(.75rem + env(safe-area-inset-bottom))" }}>
      <a href={waLink(HELLO)} target="_blank" rel="noopener" aria-label="WhatsApp Azzie" className="btn btn-wa h-16 w-16 shrink-0 p-0 !shadow-none" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 0 }}>
        <WhatsApp className="block h-8 w-8" />
      </a>
      {count > 0 ? (
        <button onClick={() => setOpen(true)} className="btn btn-orange h-16 flex-1 justify-between px-6 text-xl !shadow-none">
          <span className="flex items-center gap-2"><Bag className="h-5 w-5" /> {count} in basket</span>
          <span>{money(total)}</span>
        </button>
      ) : (
        <button onClick={() => scrollToId("menu")} className="btn btn-orange h-16 flex-1 justify-center text-2xl !shadow-none">
          Order now <Arrow className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
