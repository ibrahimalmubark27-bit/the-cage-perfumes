import { images } from "../assets/images";
import { useStore } from "../store";
import { cn } from "../utils/cn";
import { Button } from "./ui";

export function Hero() {
  const { t, lang, scrollTo } = useStore();
  const rtl = lang === "ar";

  return (
    <section id="home" className="marble relative overflow-hidden pt-[72px] lg:pt-[clamp(104px,10.5vw,152px)]">
      <div className="relative grid lg:min-h-[min(60vw,calc(100svh-10.5vw-24px))] lg:grid-cols-[42%_58%]">
        {/* Copy */}
        <div className="relative z-10 flex items-center px-6 pb-16 pt-10 sm:px-10 lg:pe-8 lg:ps-[12vw] lg:py-16">
          <div>
            <h1
              className="animate-fade-up font-display text-[clamp(3rem,7.8vw,7.25rem)] leading-[0.98] tracking-[-0.02em] text-ink-900"
              style={{ animationDelay: "150ms" }}
            >
              <span className="block">{t.hero.title1}</span>
              <span className="block">{t.hero.title2}</span>
            </h1>

            <div className="animate-fade-up mt-9 h-[2px] w-[77px] bg-gold-500" style={{ animationDelay: "320ms" }} />

            <p
              className="animate-fade-up mt-9 max-w-[30.5rem] font-display text-[clamp(1.3rem,2.5vw,2.25rem)] leading-[1.25] text-ink-900"
              style={{ animationDelay: "440ms" }}
            >
              {t.hero.text}
            </p>

            <div className="animate-fade-up mt-12 lg:mt-14" style={{ animationDelay: "560ms" }}>
              <Button onClick={() => scrollTo("shop")}>{t.hero.cta}</Button>
            </div>
          </div>
        </div>

        {/* Photo — the cage sits on the outer edge, the marble wall melts into the page */}
        <div className="hero-mask relative order-first aspect-[4/3] overflow-hidden lg:order-last lg:aspect-auto">
          <img
            src={images.hero}
            alt={
              rtl ? "قنينة عطر سوداء داخل قفص ذهبي على قاعدة رخامية" : "Black perfume bottle inside a golden cage on a marble pedestal"
            }
            className={cn(
              "animate-photo-in absolute inset-0 h-full w-full object-cover object-[80%_center] lg:object-[85%_center]",
              rtl && "-scale-x-100"
            )}
          />
        </div>
      </div>
    </section>
  );
}
