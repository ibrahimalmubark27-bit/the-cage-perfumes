import { useEffect, useRef, useState, type CSSProperties } from "react";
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

/** A real product photograph in an arched frame, with an offset gold outline. */
function Arch({
  src,
  alt,
  className,
  delay,
  depth,
  position = "50% 50%",
}: {
  src: string;
  alt: string;
  className: string;
  delay: number;
  depth: number;
  position?: string;
}) {
  return (
    <div className={cn("arch absolute", className)} style={{ "--d": depth, "--delay": `${delay}ms` } as CSSProperties}>
      <span className="arch__frame" aria-hidden="true" />
      <div className="arch__photo">
        <img src={src} alt={alt} className="h-full w-full object-cover" style={{ objectPosition: position }} />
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
    <section id="home" className="hero-dark relative overflow-hidden pt-[72px] text-cream-50 lg:pt-[clamp(104px,10.5vw,152px)]">
      <div aria-hidden="true" className="hero-dark__glow" />
      <div className="relative mx-auto grid max-w-[1500px] items-center gap-6 px-6 pb-20 pt-10 sm:px-10 lg:min-h-[min(56vw,calc(100svh-10.5vw))] lg:grid-cols-[44%_56%] lg:gap-0 lg:px-[6vw] lg:pb-24 lg:pt-6">
        {/* Copy */}
        <div className="relative z-10 order-last lg:order-none">
          <p className="animate-fade-up mb-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.42em] text-gold-300 lg:mb-8 lg:text-[13px]" style={{ animationDelay: "100ms" }}>
            <span className="h-px w-10 bg-gold-400" />
            {rtl ? "دار العطور والبخور" : "Maison de Parfum"}
          </p>

          <h1 className="font-display text-[clamp(3rem,6.6vw,6.4rem)] leading-[1.02] tracking-[-0.02em] text-cream-50">
            <SplitLine text={t.hero.title1} delay={250} />
            <SplitLine text={t.hero.title2} delay={650} className="hero-shimmer hero-shimmer--dark italic" />
          </h1>

          <div className="hero-rule mt-8 h-[2px] w-[77px] bg-gold-400" />

          <p
            className="animate-fade-up mt-8 max-w-[28rem] text-[clamp(1.05rem,1.5vw,1.3rem)] leading-[1.7] text-cream-200/80"
            style={{ animationDelay: "1300ms" }}
          >
            {t.hero.text}
          </p>

          <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-6 lg:mt-12" style={{ animationDelay: "1450ms" }}>
            <Button variant="gold" onClick={() => scrollTo("shop")} className="btn-sheen">
              {t.hero.cta}
            </Button>
            <button
              type="button"
              onClick={() => scrollTo("collections")}
              className="text-xs font-medium uppercase tracking-[0.24em] text-cream-200/80 underline-offset-8 transition-colors hover:text-gold-300 hover:underline"
            >
              {t.signature.link}
            </button>
          </div>
        </div>

        {/* Visual — three real product photographs in arches that rise into place */}
        <div
          ref={stage}
          className={cn("hero-arches relative mx-auto aspect-[1/1] w-full max-w-[640px] lg:aspect-[1/0.92] lg:max-w-none", go && "is-in")}
          role="img"
          aria-label={rtl ? "منتجات ذا كيج: بخور سحر العود وعبق المسك ومرش Eagle" : "The Cage: Sehr Al Oud and Abaq Al Misk bakhoor with the Eagle spray"}
        >
          <Arch
            src={images.abaqAlmisk}
            alt=""
            className="start-0 top-[14%] h-[60%] w-[29%]"
            delay={250}
            depth={0.6}
            position="45% 55%"
          />
          <Arch
            src={images.sehrAloud}
            alt=""
            className="start-[32%] top-0 z-10 h-[92%] w-[38%]"
            delay={0}
            depth={1}
            position="50% 45%"
          />
          <Arch
            src={images.eagle500}
            alt=""
            className="end-0 top-[28%] h-[62%] w-[26%]"
            delay={450}
            depth={0.75}
            position="50% 62%"
          />
          <GoldDust density={0.00016} />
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
