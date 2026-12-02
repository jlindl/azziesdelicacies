"use client";
import { useEffect, useState } from "react";
import { MENU, money, waLink } from "@/lib/data";
import { useBasket } from "./store";
import { Close, Lock, Minus, Plus, Sparkle, WhatsApp } from "./icons";

type Stage = "basket" | "checkout" | "paying" | "done";

export default function Basket() {
  const { basket, add, remove, clear, total, count, open, setOpen } = useBasket();
  const [stage, setStage] = useState<Stage>("basket");
  const [mode, setMode] = useState<"delivery" | "collect">("delivery");
  const [form, setForm] = useState({ name: "", phone: "", address: "", notes: "", card: "4242 4242 4242 4242", exp: "12 / 28", cvc: "123" });
  const [ref, setRef] = useState("");
  const [summary, setSummary] = useState("");

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open && stage === "done") setStage("basket");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, stage, setOpen]);

  const lines = Object.entries(basket).map(([id, q]) => ({ item: MENU.find((m) => m.id === id)!, q }));
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const pay = (e: React.FormEvent) => {
    e.preventDefault();
    setStage("paying");
    const r = "AZ-" + Math.floor(1000 + Math.random() * 9000);
    const s = [
      `Hi Azzie, order ${r} from the website:`,
      ...lines.map((l) => `${l.q} x ${l.item.name}`),
      `Total ${money(total)} (paid by card)`,
      mode === "delivery" ? `Delivery to: ${form.address || "-"}` : "Collection",
      form.notes ? `Notes: ${form.notes}` : "",
      `${form.name} ${form.phone}`,
    ].filter(Boolean).join("\n");
    setTimeout(() => {
      setRef(r);
      setSummary(s);
      setStage("done");
      clear();
    }, 1600);
  };

  const input = "w-full rounded-2xl border-2 border-ink/15 bg-white px-4 py-3 text-[15px] outline-none transition focus:border-ink";

  return (
    <div className={`fixed inset-0 z-[80] ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-ink/60 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside
        role="dialog"
        aria-label="Your order"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[460px] flex-col bg-paper shadow-2xl transition-transform duration-700 [transition-timing-function:var(--ease-expo)] ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <header className="flex items-center justify-between bg-orange px-6 py-5">
          <div>
            <p className="script text-lg leading-none">Bon appétit</p>
            <h2 className="display text-3xl">{stage === "checkout" || stage === "paying" ? "Checkout" : stage === "done" ? "Sorted." : "Your order"}</h2>
          </div>
          <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-ink text-cream transition hover:rotate-90" aria-label="Close">
            <Close className="h-5 w-5" />
          </button>
        </header>

        {stage === "basket" && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-6" data-lenis-prevent>
              {lines.length === 0 ? (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <Sparkle className="twinkle mx-auto h-10 w-10 text-orange" />
                    <p className="display mt-4 text-3xl">Nothing in here yet</p>
                    <p className="mt-2 text-ink/60">Tap + on anything on the menu.</p>
                  </div>
                </div>
              ) : (
                <ul className="space-y-3">
                  {lines.map(({ item, q }) => (
                    <li key={item.id} className="flex items-center gap-4 rounded-3xl bg-white p-3 shadow-[0_2px_0_rgba(20,14,10,.08)]">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-orange">
                        {item.img ? <img src={item.img} alt="" className="h-full w-full object-cover" style={{ objectPosition: item.imgPos }} /> : <div className="display grid h-full place-items-center text-2xl">{item.name[0]}</div>}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="display truncate text-lg leading-tight">{item.name}</p>
                        <p className="text-sm text-ink/60">{money(item.price * q)}</p>
                      </div>
                      <div className="flex items-center gap-2 rounded-full bg-cream p-1">
                        <button onClick={() => remove(item.id)} className="grid h-8 w-8 place-items-center rounded-full bg-white" aria-label={`Remove one ${item.name}`}><Minus className="h-3.5 w-3.5" /></button>
                        <span className="display w-5 text-center text-lg">{q}</span>
                        <button onClick={() => add(item.id)} className="grid h-8 w-8 place-items-center rounded-full bg-ink text-cream" aria-label={`Add one ${item.name}`}><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <footer className="border-t-2 border-ink/10 px-6 py-5">
              <div className="mb-4 flex items-end justify-between">
                <span className="text-ink/60">{count} item{count === 1 ? "" : "s"}</span>
                <span className="display text-4xl">{money(total)}</span>
              </div>
              <button disabled={!count} onClick={() => setStage("checkout")} className="btn btn-ink w-full justify-center py-4 text-lg disabled:opacity-40">
                Checkout <Lock className="h-4 w-4" />
              </button>
            </footer>
          </>
        )}

        {(stage === "checkout" || stage === "paying") && (
          <form onSubmit={pay} className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6" data-lenis-prevent>
              <div className="grid grid-cols-2 gap-2 rounded-full bg-cream p-1.5">
                {(["delivery", "collect"] as const).map((m) => (
                  <button type="button" key={m} onClick={() => setMode(m)} className={`display rounded-full py-2.5 text-base transition ${mode === m ? "bg-ink text-cream" : "text-ink/70"}`}>
                    {m === "delivery" ? "Local delivery" : "Collect"}
                  </button>
                ))}
              </div>
              <div className="space-y-3">
                <input required placeholder="Your name" value={form.name} onChange={set("name")} className={input} />
                <input required type="tel" placeholder="Mobile number" value={form.phone} onChange={set("phone")} className={input} />
                {mode === "delivery" && <input required placeholder="Address and postcode (Milton Keynes area)" value={form.address} onChange={set("address")} className={input} />}
                <textarea placeholder="Allergies or notes for Azzie" value={form.notes} onChange={set("notes")} rows={2} className={input} />
              </div>
              <div className="rounded-3xl bg-ink p-5 text-cream">
                <div className="mb-4 flex items-center justify-between">
                  <p className="display text-xl">Pay by card</p>
                  <span className="rounded-full bg-orange px-3 py-1 text-xs font-bold text-ink">DEMO, no real payment</span>
                </div>
                <div className="space-y-3">
                  <input aria-label="Card number" value={form.card} onChange={set("card")} className="w-full rounded-2xl bg-white/10 px-4 py-3 font-mono tracking-widest outline-none focus:bg-white/15" />
                  <div className="grid grid-cols-2 gap-3">
                    <input aria-label="Expiry" value={form.exp} onChange={set("exp")} className="rounded-2xl bg-white/10 px-4 py-3 font-mono outline-none" />
                    <input aria-label="CVC" value={form.cvc} onChange={set("cvc")} className="rounded-2xl bg-white/10 px-4 py-3 font-mono outline-none" />
                  </div>
                </div>
                <p className="mt-3 flex items-center gap-2 text-xs text-cream/60"><Lock className="h-3.5 w-3.5" /> On the live site this is a secure card payment.</p>
              </div>
              {mode === "delivery" && <p className="text-sm text-ink/60">Delivery is done by Azzie himself around Milton Keynes. He'll confirm the delivery time on WhatsApp.</p>}
            </div>
            <footer className="border-t-2 border-ink/10 px-6 py-5">
              <button disabled={stage === "paying"} className="btn btn-orange w-full justify-center py-4 text-lg">
                {stage === "paying" ? (
                  <span className="flex items-center gap-3"><span className="h-5 w-5 animate-spin rounded-full border-[3px] border-ink border-t-transparent" /> Paying…</span>
                ) : (
                  <>Pay {money(total)}</>
                )}
              </button>
              <button type="button" onClick={() => setStage("basket")} className="mt-3 w-full text-center text-sm text-ink/60 underline-offset-4 hover:underline">Back to basket</button>
            </footer>
          </form>
        )}

        {stage === "done" && (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="relative">
              <img src="/img/logo-on-orange.png" alt="Azzie's Delicacies" className="drop-in w-56 rounded-[2rem] bg-orange p-5" />
              <Sparkle className="twinkle absolute -right-4 -top-4 h-8 w-8 text-orange" />
            </div>
            <p className="display mt-8 text-4xl">Order {ref} is in.</p>
            <p className="mt-3 max-w-xs text-ink/70">Demo complete. On the live site Azzie gets the order straight away and you get a confirmation by text.</p>
            <a href={waLink(summary)} target="_blank" rel="noopener" className="btn btn-wa mt-8 px-6 py-3.5">
              <WhatsApp className="h-5 w-5" /> Send it to Azzie on WhatsApp
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
