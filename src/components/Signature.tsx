import { images } from "../assets/images";
import { useStore } from "../store";
import { cn } from "../utils/cn";
import { Button, Reveal } from "./ui";

export function Signature() {
  const { t, lang, scrollTo } = useStore();
  const rtl = lang === "ar";

  return (
    <section className="relative overflow-hidden bg-[#e3cfb3]">
      {/* Full-bleed photograph — a mirrored wall on the left keeps the bottle on the outer side */}
      <div className="relative aspect-[4/3] w-full overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
        <img
          src={images.signatureWide}
          alt={
            rtl ? "قنينة عطر كريستالية بجانب زهرة ياسمين" : "Clear crystal perfume bottle beside a jasmine blossom in warm light"
          }
          className={cn("h-full w-full object-cover object-[88%_50%] lg:object-[100%_50%]", rtl && "-scale-x-100")}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#f6ead8]/70 via-[#f6ead8]/25 to-transparent lg:block rtl:bg-gradient-to-l"
      />

      <div className="relative flex items-center px-6 py-14 sm:px-10 lg:min-h-[min(56vw,780px)] lg:ps-[10vw] lg:py-24">
        <div>
          <Reveal>
            <p className="text-[13px] uppercase tracking-[0.24em] text-ink-900 lg:text-[19px]">{t.signature.eyebrow}</p>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="mt-7 font-display text-[clamp(2.6rem,5.6vw,5.2rem)] leading-[1.12] tracking-[-0.01em] text-ink-900 lg:mt-9">
              <span className="block">{t.signature.title1}</span>
              <span className="block">{t.signature.title2}</span>
            </h2>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-8 max-w-[24rem] font-display text-[clamp(1.25rem,2.3vw,2.1rem)] leading-[1.3] text-ink-900 lg:mt-10">
              {t.signature.text}
            </p>
          </Reveal>

          <Reveal delay={300} className="mt-10 lg:mt-12">
            <Button onClick={() => scrollTo("shop")}>{t.signature.cta}</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
