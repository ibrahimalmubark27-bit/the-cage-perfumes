import { useEffect, useState } from "react";
import logoMask from "../assets/logo-mask.png";
import { useStore } from "../store";
import { cn } from "../utils/cn";

const SEEN_KEY = "cage-intro-seen";

/**
 * Opening ceremony: a gold cage draws itself, its door swings open, a bird
 * flies out and the curtain lifts on the site. "Every scent begins caged —
 * then it is set free." Plays once per browser session; click to skip.
 */
export function Intro() {
  const { lang } = useStore();
  const [phase, setPhase] = useState<"play" | "lift" | "done">(() => {
    if (typeof window === "undefined") return "done";
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    return reduced || sessionStorage.getItem(SEEN_KEY) ? "done" : "play";
  });

  useEffect(() => {
    if (phase !== "play") return;
    document.documentElement.style.overflow = "hidden";
    const lift = window.setTimeout(() => setPhase("lift"), 3300);
    return () => window.clearTimeout(lift);
  }, [phase]);

  useEffect(() => {
    if (phase !== "lift") return;
    sessionStorage.setItem(SEEN_KEY, "1");
    window.dispatchEvent(new Event("intro:lift"));
    document.documentElement.style.overflow = "";
    const done = window.setTimeout(() => setPhase("done"), 1300);
    return () => window.clearTimeout(done);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      className={cn("intro fixed inset-0 z-[100] flex cursor-pointer items-center justify-center", phase === "lift" && "intro--lift")}
      onClick={() => setPhase("lift")}
      role="presentation"
    >
      <div className="intro__glow" />
      <div className="relative flex flex-col items-center">
        {/* The official logo, revealed from the bottom up and lit by a passing gold sheen */}
        <span
          aria-hidden="true"
          className="intro__logo block aspect-[1000/792] h-[min(42vh,320px)]"
          style={{
            WebkitMaskImage: `url(${logoMask})`,
            maskImage: `url(${logoMask})`,
            WebkitMaskSize: "contain",
            maskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
          }}
        />
        <span className="intro__line mt-8 block h-px w-40 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      </div>

      <p className="intro__skip absolute bottom-8 text-[11px] uppercase tracking-[0.3em] text-cream-200/40">
        {lang === "ar" ? "اضغط للدخول" : "Click to enter"}
      </p>
    </div>
  );
}
