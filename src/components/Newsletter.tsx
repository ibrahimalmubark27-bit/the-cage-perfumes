import { useState, type FormEvent } from "react";
import { useStore } from "../store";
import { cn } from "../utils/cn";
import { CheckIcon, LongArrowIcon } from "./Icons";
import { Eyebrow, Reveal } from "./ui";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Newsletter() {
  const { t } = useStore();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setStatus(EMAIL_PATTERN.test(email.trim()) ? "done" : "error");
  };

  return (
    <section className="relative overflow-hidden bg-ink-900 py-20 text-cream-50 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(55% 90% at 85% 0%, rgb(201 169 97 / 0.16), transparent 70%)" }}
      />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-24 lg:px-14">
        <Reveal>
          <Eyebrow className="text-gold-400">
            <span className="text-gold-300">{t.newsletter.eyebrow}</span>
          </Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(2.5rem,4.6vw,3.75rem)] leading-[1.06] tracking-[-0.01em]">
            {t.newsletter.title}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream-200/85">{t.newsletter.text}</p>
        </Reveal>

        <Reveal delay={150}>
          {status === "done" ? (
            <div className="animate-rise flex items-start gap-5 border border-gold-500/60 p-7" role="status">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-400 text-ink-900">
                <CheckIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-2xl leading-snug">{t.newsletter.success}</p>
                <p className="mt-2 break-all text-sm text-cream-200/70" dir="auto">
                  {email.trim()}
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div
                className={cn(
                  "flex items-center gap-3 border-b pb-3 transition-colors duration-300 focus-within:border-gold-400",
                  status === "error" ? "border-gold-400" : "border-cream-50/30"
                )}
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  {t.newsletter.placeholder}
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder={t.newsletter.placeholder}
                  aria-invalid={status === "error"}
                  className="h-14 w-full min-w-0 bg-transparent text-lg text-cream-50 outline-none placeholder:text-cream-200/55"
                />
                <button
                  type="submit"
                  className="group/sub inline-flex h-12 shrink-0 items-center gap-3 bg-gold-400 px-5 text-xs font-medium uppercase tracking-[0.2em] text-ink-900 transition-all duration-200 hover:bg-gold-300 active:scale-[0.97]"
                >
                  {t.newsletter.cta}
                  <span className="rtl:-scale-x-100">
                    <LongArrowIcon className="h-3 w-6 transition-transform duration-300 ease-out-expo group-hover/sub:translate-x-1" />
                  </span>
                </button>
              </div>
              <p
                className={cn("mt-3 min-h-5 text-sm", status === "error" ? "text-gold-300" : "text-cream-200/65")}
                role={status === "error" ? "alert" : undefined}
              >
                {status === "error" ? t.newsletter.invalid : t.newsletter.note}
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
