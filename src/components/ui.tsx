import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { LongArrowIcon, StarIcon } from "./Icons";

/* ----------------------------- Button ----------------------------- */

type Variant = "outline" | "solid" | "gold";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  arrow?: boolean;
  children: ReactNode;
}

const buttonVariants: Record<Variant, string> = {
  outline: "border-[1.5px] border-gold-500 text-ink-900 hover:border-gold-400 hover:bg-gold-400",
  solid: "bg-ink-900 text-cream-50 hover:bg-ink-700",
  gold: "bg-gold-400 text-ink-900 hover:bg-gold-300",
};

export function Button({ variant = "outline", arrow = true, className, children, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      {...rest}
      className={cn(
        "group/btn inline-flex items-center justify-center gap-5 px-9 py-[18px] text-[13px] uppercase tracking-[0.2em] transition-all duration-300 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 lg:px-11 lg:py-[21px] lg:text-[15px]",
        buttonVariants[variant],
        className
      )}
    >
      <span>{children}</span>
      {arrow && (
        <span className="rtl:-scale-x-100">
          <LongArrowIcon className="h-3 w-7 transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-1.5 lg:w-8" />
        </span>
      )}
    </button>
  );
}

export function IconButton({
  label,
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      {...rest}
      className={cn(
        "relative inline-flex h-11 w-11 items-center justify-center text-ink-900 transition-colors duration-200 hover:text-gold-600 active:scale-95",
        className
      )}
    >
      {children}
    </button>
  );
}

/* --------------------------- Typography --------------------------- */

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "text-[13px] uppercase tracking-[0.24em] text-ink-900 lg:text-[15px]",
        className
      )}
    >
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  align?: "center" | "start";
  tone?: "dark" | "light";
  className?: string;
}

export function SectionHeading({ eyebrow, title, text, align = "center", tone = "dark", className }: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <div className={cn("max-w-2xl", align === "center" ? "mx-auto text-center" : "text-start", className)}>
      {eyebrow && <Eyebrow className={light ? "text-gold-300" : undefined}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "mt-5 font-display text-[clamp(2.5rem,4.8vw,3.9rem)] leading-[1.1] tracking-[-0.01em]",
          light ? "text-cream-50" : "text-ink-900"
        )}
      >
        {title}
      </h2>
      {text && (
        <p className={cn("mt-5 text-[17px] leading-[1.7]", light ? "text-cream-200/80" : "text-ink-500")}>{text}</p>
      )}
    </div>
  );
}

export function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-0.5", className)} role="img" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <StarIcon key={i} className={cn("h-3.5 w-3.5", i > Math.round(value) ? "text-cream-400" : "text-gold-500")} />
      ))}
    </div>
  );
}

/* ----------------------------- Reveal ----------------------------- */

/** Fades content up once it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    observer.observe(el);
    // Safety net: never leave content hidden if the observer does not fire.
    const fallback = window.setTimeout(() => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) setVisible(true);
    }, 1200);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
