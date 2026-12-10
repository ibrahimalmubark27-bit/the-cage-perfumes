import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cutouts } from "../assets/images";
import { defaultSizeIndex, getProduct, priceFor, wasFor, type Product } from "../data/products";
import { formatPrice } from "../i18n";
import { useStore } from "../store";
import { cn } from "../utils/cn";
import { GoldDust } from "./Effects";
import { Button } from "./ui";

/** Splits a line into per-letter spans that rise in from a mask, one after another. */
function SplitLine({ text, delay, className }: { text: string; delay: number; className?: string }) {
  // Arabic letters must stay joined, so animate whole words instead of letters.
  const arabic = /[؀-ۿ]/.test(text);
  const words = text.split(/\s+/).filter(Boolean);
  let n = 0;
  return (
    <span className={cn("split-line block", className)} aria-label={text}>
      {words.map((word, w) => (
        // Each word stays together so lines never break mid-word.
        <span key={w} className="inline-block whitespace-nowrap" aria-hidden="true">
          {(arabic ? [word] : Array.from(word)).map((ch, i) => (
            <span key={i} className="split-mask">
              <span className="split-char" style={{ animationDelay: `${delay + n++ * (arabic ? 120 : 45)}ms` }}>
                {ch}
              </span>
            </span>
          ))}
          {w < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}

/** Waits for the opening intro to lift (or starts right away when there is none). */
function useIntroDone() {
  const [go, setGo] = useState(false);
  useEffect(() => {
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setGo(true), 200);
    };
    if (document.querySelector(".intro")) window.addEventListener("intro:lift", start, { once: true });
    else start();
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("intro:lift", start);
    };
  }, []);
  return go;
}

type ShelfItem = { id: string; img: string; h: number };

/** Real product cut-outs, in shelf order — the bakhoor sits in the middle, lower than the sprays. */
const SHELF: ShelfItem[] = [
  { id: "eagle", img: cutouts.eagle, h: 1 },
  { id: "love-bird", img: cutouts.loveBird, h: 1 },
  { id: "seagull", img: cutouts.seagull, h: 1 },
  { id: "sehr-al-oud", img: cutouts.sehr, h: 0.62 },
  { id: "abaq-al-misk", img: cutouts.abaq, h: 0.62 },
  { id: "blue-bird", img: cutouts.blueBird, h: 1 },
  { id: "flamingo", img: cutouts.flamingo, h: 1 },
  { id: "freedom", img: cutouts.freedom, h: 1 },
];

/**
 * The product shelf: every product drops onto a gold shelf in turn, lifts when
 * hovered, and opens in place when chosen — the rest of the shelf blurs back
 * while the size, price and "add to bag" appear underneath.
 */
function Shelf({ go }: { go: boolean }) {
  const { lang, t, addToCart, notify, openCart, scrollTo } = useStore();
  const [focus, setFocus] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [sizeIndex, setSizeIndex] = useState(0);

  const items = SHELF.flatMap((s) => {
    const product = getProduct(s.id);
    return product ? [{ ...s, product }] : [];
  });
  const active = items.find((i) => i.id === focus)?.product;
  const hovered = items.find((i) => i.id === hover)?.product;
  const nameOf = (p: Product) => (lang === "ar" ? p.nameAr : p.name);
  const sizeLabel = (p: Product, i: number) => (lang === "ar" ? p.sizes[i].labelAr : p.sizes[i].label);

  useEffect(() => {
    if (!focus) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFocus(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focus]);

  const choose = (id: string, product: Product) => {
    setFocus((cur) => (cur === id ? null : id));
    setSizeIndex(defaultSizeIndex(product));
  };

  const add = () => {
    if (!active) return;
    addToCart(active, sizeIndex, 1);
    notify(t.cart.added, t.cart.viewBag, openCart);
  };

  const was = active ? wasFor(active, sizeIndex) : undefined;

  return (
    <div className="shelf">
      <div className={cn("shelf__row no-scrollbar", go && "is-in", focus && "has-focus")}>
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={focus === item.id}
            aria-label={nameOf(item.product)}
            onClick={() => choose(item.id, item.product)}
            onMouseEnter={() => setHover(item.id)}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover(item.id)}
            onBlur={() => setHover(null)}
            className={cn("shelf__item", focus === item.id && "is-focus")}
            style={{ "--i": i, "--h": item.h } as CSSProperties}
          >
            <span className="shelf__drop">
              <span className="shelf__lift">
                <img src={item.img} alt="" draggable={false} className="shelf__img" />
              </span>
              <span className="shelf__glow" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
      <div className="shelf__board" aria-hidden="true" />

      {/* Under the shelf: a hint, the hovered product's name, or the chosen product */}
      <div className="shelf__info" aria-live="polite">
        {active ? (
          <div key={active.id} className="animate-fade-up flex flex-col items-center gap-4 text-center">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold-300">{t.modal.category[active.category]}</p>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,3vw,2.8rem)] leading-none text-cream-50">{nameOf(active)}</h2>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-cream-200/70">
                {lang === "ar" ? active.notesAr : active.notes}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {active.sizes.length > 1 ? (
                active.sizes.map((size, i) => (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setSizeIndex(i)}
                    aria-pressed={i === sizeIndex}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm transition-colors",
                      i === sizeIndex
                        ? "border-gold-400 bg-gold-400 text-ink-900"
                        : "border-cream-50/25 text-cream-100 hover:border-gold-400"
                    )}
                  >
                    {sizeLabel(active, i)}
                  </button>
                ))
              ) : (
                <span className="text-sm text-cream-200/70">{sizeLabel(active, 0)}</span>
              )}
              <span className="flex items-baseline gap-2 px-2 tabular-nums">
                <span className="font-display text-3xl text-gold-300">{formatPrice(priceFor(active, sizeIndex), lang)}</span>
                {was && <span className="text-sm text-cream-200/50 line-through">{formatPrice(was, lang)}</span>}
              </span>
              <Button variant="gold" arrow={false} onClick={add} className="btn-sheen">
                {t.shop.add}
              </Button>
              <button
                type="button"
                onClick={() => setFocus(null)}
                className="px-2 text-xs uppercase tracking-[0.2em] text-cream-200/60 transition-colors hover:text-gold-300"
              >
                {t.hero.close} ✕
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 text-center">
            <p
              key={hovered?.id ?? "hint"}
              className="animate-fade-in font-display text-[clamp(1.5rem,2.4vw,2.2rem)] leading-none text-cream-50"
            >
              {hovered ? nameOf(hovered) : t.hero.hint}
            </p>
            <p className="min-h-[1.25rem] text-sm text-cream-200/60">
              {hovered ? (lang === "ar" ? hovered.notesAr : hovered.notes) : ""}
            </p>
            <button
              type="button"
              onClick={() => scrollTo("shop")}
              className="text-xs font-medium uppercase tracking-[0.26em] text-gold-300 underline-offset-8 hover:underline"
            >
              {t.hero.view}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function Hero() {
  const { t, lang, scrollTo } = useStore();
  const rtl = lang === "ar";
  const stage = useRef<HTMLDivElement>(null);
  const go = useIntroDone();

  // Pointer + scroll parallax on the photograph (desktop pointers only).
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia?.("(pointer: fine)").matches;
    let mx = 0;
    let my = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    const move = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    const loop = () => {
      cx += (mx - cx) * 0.06;
      cy += (my - cy) * 0.06;
      const sy = Math.min(window.scrollY, 900);
      el.style.setProperty("--px", `${cx * -26}px`);
      el.style.setProperty("--py", `${cy * -18 + sy * 0.12}px`);
      el.style.setProperty("--rx", `${cy * 3}deg`);
      el.style.setProperty("--ry", `${cx * -4}deg`);
      raf = requestAnimationFrame(loop);
    };
    if (fine) window.addEventListener("pointermove", move, { passive: true });
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section
      id="home"
      className="hero-dark relative -mx-3 flex min-h-[100svh] flex-col overflow-hidden sm:-mx-4 lg:-mx-[1.5vw] pt-[72px] text-cream-50 lg:pt-[clamp(104px,10.5vw,152px)]"
    >
      <div aria-hidden="true" className="hero-dark__glow" />
      <GoldDust density={0.00012} />

      <div ref={stage} className="relative z-10 flex flex-1 flex-col justify-center gap-8 pb-16 pt-6 lg:gap-6 lg:pb-12">
        {/* Title */}
        <div className="px-6 text-center">
          <p
            className="animate-fade-up mb-4 inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.42em] text-gold-300 lg:text-[12px]"
            style={{ animationDelay: "100ms" }}
          >
            <span className="h-px w-8 bg-gold-400" />
            {rtl ? "ذا كيج — دار العطور والبخور" : "The Cage — Maison de Parfum"}
            <span className="h-px w-8 bg-gold-400" />
          </p>
          <h1 className="font-display text-[clamp(2.6rem,5vw,5rem)] leading-[1.05] tracking-[-0.02em] text-cream-50">
            <SplitLine text={`${t.hero.title1} ${t.hero.title2}`} delay={250} className="hero-shimmer hero-shimmer--dark" />
          </h1>
        </div>

        <Shelf go={go} />
      </div>

      <button
        type="button"
        onClick={() => scrollTo("collections")}
        aria-label={rtl ? "انزل" : "Scroll down"}
        className="scroll-cue absolute bottom-6 start-1/2 z-10 hidden -translate-x-1/2 lg:block rtl:translate-x-1/2"
      >
        <span />
      </button>
    </section>
  );
}
