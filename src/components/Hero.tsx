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
function PhotoStrips({ src, alt, rtl }: { src: string; alt: string; rtl: boolean }) {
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
            className={cn(
              "strip__img object-cover",
              rtl
                ? "object-[0%_center] sm:object-[18%_center] lg:object-[30%_center]"
                : "object-[100%_center] sm:object-[82%_center] lg:object-[70%_center]",
            )}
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
      <div className="relative grid sm:min-h-[66vw] md:min-h-[min(64vw,calc(100svh-72px))] lg:min-h-[min(60vw,calc(100svh-10.5vw-24px))]">
        {/* Copy */}
        <div className="relative z-10 col-start-1 row-start-2 flex items-center justify-center px-6 pb-12 pt-8 text-center sm:row-start-1 sm:max-w-[54%] sm:justify-start sm:px-0 sm:py-8 sm:ps-10 sm:text-start md:max-w-[50%] md:py-16 lg:max-w-[46%] lg:pe-8 lg:ps-[9vw]">
          <div>
            <p className="animate-fade-up mb-4 flex items-center justify-center gap-3 text-[10px] sm:justify-start uppercase tracking-[0.36em] text-gold-600 sm:mb-6 sm:gap-4 sm:text-[11px] lg:mb-8 lg:text-[13px]" style={{ animationDelay: "100ms" }}>
              <span className="h-px w-6 bg-gold-500 sm:w-10" />
              {rtl ? "دار العطور" : "Maison de Parfum"}
              <span className="h-px w-6 bg-gold-500 sm:hidden" />
            </p>

            <h1 className="font-display text-[clamp(2.8rem,12vw,3.4rem)] sm:text-[clamp(2.1rem,7.4vw,7rem)] leading-[1.02] tracking-[-0.02em] text-ink-900">
              <SplitLine text={t.hero.title1} delay={250} />
              <SplitLine text={t.hero.title2} delay={650} className="hero-shimmer italic" />
            </h1>

            <div className="hero-rule mx-auto mt-5 h-[2px] w-12 bg-gold-500 sm:mx-0 sm:mt-9 sm:w-[77px]" />

            <p
              className="animate-fade-up mx-auto mt-5 max-w-[30.5rem] font-display text-[1.2rem] sm:mx-0 sm:text-[clamp(0.95rem,2.4vw,2.1rem)] leading-[1.3] text-ink-900 sm:mt-9"
              style={{ animationDelay: "1300ms" }}
            >
              {t.hero.text}
            </p>

            <div className="animate-fade-up mt-7 flex flex-wrap items-center justify-center gap-8 sm:mt-12 sm:justify-start lg:mt-14" style={{ animationDelay: "1450ms" }}>
              <Button onClick={() => scrollTo("shop")} className="btn-sheen">
                {t.hero.cta}
              </Button>
            </div>
          </div>
        </div>

        {/* Visual — the real photograph assembles itself from falling strips */}
        <div ref={stage} className="hero-stage relative col-start-1 row-start-1 aspect-[1/1.02] sm:aspect-auto">
          <div className="absolute inset-0 overflow-hidden">
            <div className="hero-photo absolute inset-[-4%]">
              <PhotoStrips
                rtl={rtl}
                src={rtl ? images.heroRtl : images.hero}
                alt={rtl ? "قنينة عطر سوداء داخل قفص ذهبي على قاعدة رخامية" : "Black perfume bottle inside a golden cage on a marble pedestal"}
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-cream-50/75 sm:block via-cream-50/25 via-40% to-transparent to-60% rtl:bg-gradient-to-l"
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
