import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "../utils/cn";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------
   GoldDust — slow, glinting particles drifting upward on a canvas.
------------------------------------------------------------------- */
export function GoldDust({ className, density = 0.00009 }: { className?: string; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || reducedMotion()) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    type P = { x: number; y: number; r: number; vy: number; vx: number; tw: number; ph: number };
    let parts: P[] = [];

    const spawn = (y?: number): P => ({
      x: Math.random() * w,
      y: y ?? Math.random() * h,
      r: 0.6 + Math.random() * 1.8,
      vy: 0.12 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.15,
      tw: 0.01 + Math.random() * 0.03,
      ph: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(14, Math.min(120, Math.round(w * h * density)));
      parts = Array.from({ length: count }, () => spawn());
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y -= p.vy;
        p.x += p.vx;
        p.ph += p.tw;
        if (p.y < -6) Object.assign(p, spawn(h + 6));
        const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(p.ph));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
        g.addColorStop(0, `rgba(240, 214, 150, ${a})`);
        g.addColorStop(1, "rgba(201, 169, 97, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    resize();
    tick();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} />;
}

/* ------------------------------------------------------------------
   Smoke — soft plumes rising from a point (bukhoor).
------------------------------------------------------------------- */
export function Smoke({ className, originX = 0.5, originY = 0.62 }: { className?: string; originX?: number; originY?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || reducedMotion()) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let t = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    type S = { x: number; y: number; r: number; life: number; max: number; seed: number };
    const puffs: S[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      t += 1;
      if (t % 4 === 0) {
        puffs.push({
          x: w * originX + (Math.random() - 0.5) * 14,
          y: h * originY,
          r: 6 + Math.random() * 6,
          life: 0,
          max: 220 + Math.random() * 120,
          seed: Math.random() * 100,
        });
      }
      ctx.clearRect(0, 0, w, h);
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.life += 1;
        const k = p.life / p.max;
        if (k >= 1) {
          puffs.splice(i, 1);
          continue;
        }
        p.y -= 0.9 + k * 0.6;
        p.x += Math.sin((p.life + p.seed * 10) / 28) * 0.7 * (0.3 + k);
        p.r += 0.35;
        const alpha = Math.sin(Math.PI * k) * 0.09;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(255, 252, 246, ${alpha})`);
        g.addColorStop(1, "rgba(255, 252, 246, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    resize();
    tick();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [originX, originY]);

  return <canvas ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} />;
}

/* ------------------------------------------------------------------
   Cursor — gold dot + trailing ring that swells over anything clickable.
   Desktop pointers only.
------------------------------------------------------------------- */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia?.("(pointer: fine)").matches || reducedMotion()) return;
    document.documentElement.classList.add("has-cursor");
    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let raf = 0;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = e.target as HTMLElement | null;
      const hot = !!target?.closest("a, button, [role='button'], input, select, label");
      ring.current?.classList.toggle("cursor-ring--hot", hot);
      dot.current?.classList.add("cursor--on");
      ring.current?.classList.add("cursor--on");
    };
    const leave = () => {
      dot.current?.classList.remove("cursor--on");
      ring.current?.classList.remove("cursor--on");
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}

/* ------------------------------------------------------------------
   Tilt — subtle 3D tilt + moving glare following the pointer.
------------------------------------------------------------------- */
export function Tilt({ children, className, max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia?.("(pointer: fine)").matches || reducedMotion()) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--rx", `${(0.5 - py) * max}deg`);
      el.style.setProperty("--ry", `${(px - 0.5) * max}deg`);
      el.style.setProperty("--gx", `${px * 100}%`);
      el.style.setProperty("--gy", `${py * 100}%`);
    };
    const leave = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [max]);

  return (
    <div ref={ref} className={cn("tilt", className)}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------
   Marquee — slow band of ingredient names in outlined serif.
------------------------------------------------------------------- */
export function Marquee({ words, className }: { words: string[]; className?: string }) {
  const row = [...words, ...words];
  return (
    <div className={cn("marquee relative overflow-hidden py-7 lg:py-10", className)} aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {row.map((word, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span className={cn("marquee__word font-display", i % 2 === 1 && "marquee__word--solid")}>{word}</span>
                <span className="mx-8 text-gold-500 lg:mx-12">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
