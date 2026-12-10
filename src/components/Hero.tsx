import { useEffect, useRef, useState } from "react";
import { images } from "../assets/images";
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

const STRIPS = 7;

/**
 * The real photograph, cut into vertical strips that fall in from above and
 * below in turn and lock together — a gold seam flashes along each join.
 * Starts once the opening intro has lifted.
 */
function PhotoStrips({ src, alt }: { src: string; alt: string }) {
  const [go, setGo] = useState(false);

  useEffect(() => {
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setGo(true), 250);
    };
    if (document.querySelector(".intro")) window.addEventListener("intro:lift", start, { once: true });
    else start();
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("intro:lift", start);
    };
  }, []);

  return (
    <div className={cn("strips absolute inset-0", go && "strips--go")} role="img" aria-label={alt}>
      {Array.from({ length: STRIPS }, (_, i) => (
        <div
          key={i}
          className={cn("strip", i % 2 ? "strip--up" : "strip--down")}
          style={{
            left: `${(i * 100) / STRIPS}%`,
            width: `calc(${100 / STRIPS}% + 1px)`,
            transitionDelay: `${i * 110}ms`,
          }}
        >
          <img
            src={src}
            alt=""
            className="strip__img object-cover object-[80%_center] md:object-[100%_center] lg:object-[85%_center]"
            style={{ width: `${STRIPS * 100}%`, marginLeft: `-${i * 100}%` }}
          />
          {i > 0 && <span className="strip__seam" style={{ animationDelay: `${900 + i * 110}ms` }} />}
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  const { t, lang, scrollTo } = useStore();
  const rtl = lang === "ar";
  const stage = useRef<HTMLDivElement>(null);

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
    <section id="home" className="marble relative overflow-hidden pt-[72px] lg:pt-[clamp(104px,10.5vw,152px)]">
      <div className="relative grid md:min-h-[min(78vw,calc(100svh-72px))] lg:min-h-[min(60vw,calc(100svh-10.5vw-24px))] lg:grid-cols-[42%_58%]">
        {/* Copy */}
        <div className="relative z-10 order-last mt-4 flex items-center px-6 pb-16 pt-0 sm:px-10 md:order-none md:col-start-1 md:row-start-1 md:mt-0 md:max-w-[50%] md:py-16 md:ps-10 lg:col-start-1 lg:max-w-none lg:pe-8 lg:ps-[12vw]">
          <div>
            <p className="animate-fade-up mb-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.42em] text-gold-600 lg:mb-8 lg:text-[13px]" style={{ animationDelay: "100ms" }}>
              <span className="h-px w-10 bg-gold-500" />
              {rtl ? "دار العطور" : "Maison de Parfum"}
            </p>

            <h1 className="font-display text-[clamp(3.1rem,7.8vw,7.25rem)] leading-[1.02] tracking-[-0.02em] text-ink-900">
              <SplitLine text={t.hero.title1} delay={250} />
              <SplitLine text={t.hero.title2} delay={650} className="hero-shimmer italic" />
            </h1>

            <div className="hero-rule mt-9 h-[2px] w-[77px] bg-gold-500" />

            <p
              className="animate-fade-up mt-9 max-w-[30.5rem] font-display text-[clamp(1.3rem,2.5vw,2.25rem)] leading-[1.25] text-ink-900"
              style={{ animationDelay: "1300ms" }}
            >
              {t.hero.text}
            </p>

            <div className="animate-fade-up mt-12 flex flex-wrap items-center gap-8 lg:mt-14" style={{ animationDelay: "1450ms" }}>
              <Button onClick={() => scrollTo("shop")} className="btn-sheen">
                {t.hero.cta}
              </Button>
            </div>
          </div>
        </div>

        {/* Visual — the real photograph assembles itself from falling strips */}
        <div ref={stage} className="hero-stage relative aspect-[4/5] sm:aspect-[4/3] md:col-start-1 md:row-start-1 md:aspect-auto lg:col-start-2">
          <div className="hero-mask absolute inset-0 overflow-hidden">
            <div className={cn("hero-photo absolute inset-[-4%]", rtl && "-scale-x-100")}>
              <PhotoStrips
                src={images.hero}
                alt={rtl ? "قنينة عطر سوداء داخل قفص ذهبي على قاعدة رخامية" : "Black perfume bottle inside a golden cage on a marble pedestal"}
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-cream-50/90 via-cream-50/45 via-45% to-transparent to-70% md:block lg:hidden rtl:bg-gradient-to-l"
            />
            <div className="hero-light" aria-hidden="true" />
            <GoldDust density={0.00012} />
          </div>
        </div>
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
