import { useStore } from "../store";
import { QuoteIcon } from "./Icons";
import { Reveal, SectionHeading, Stars } from "./ui";

export function Testimonials() {
  const { t, lang } = useStore();

  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-y border-cream-200 bg-cream-100 py-20 lg:scroll-mt-[clamp(84px,7vw,104px)] lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <Reveal>
          <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3 lg:mt-16 lg:gap-8">
          {t.testimonials.items.map((item, i) => (
            <Reveal key={item.name} delay={i * 120} className="h-full">
              <figure className="flex h-full flex-col rounded-xl border border-cream-300 bg-cream-50 p-8 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-gold-400 hover:shadow-soft lg:p-10">
                <div className="flex items-center justify-between">
                  <QuoteIcon className="h-9 w-9 text-gold-400" />
                  <Stars value={5} />
                </div>

                <blockquote className="mt-7 flex-1 font-display text-2xl italic leading-[1.4] text-ink-900 rtl:not-italic">
                  {lang === "ar" ? `«${item.quote}»` : `“${item.quote}”`}
                </blockquote>

                <figcaption className="mt-8 flex items-center gap-4 border-t border-cream-200 pt-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink-900 font-display text-xl text-gold-300">
                    {item.name.charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-base text-ink-900">{item.name}</span>
                    <span className="block text-sm text-ink-500">{item.city}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
