import { images } from "../assets/images";
import { useStore } from "../store";
import { SparkIcon } from "./Icons";
import { Button, Eyebrow, Reveal } from "./ui";

export function Story() {
  const { t, lang, shopCategory } = useStore();

  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden bg-cream-50 py-20 lg:scroll-mt-[clamp(84px,7vw,104px)] lg:py-28">
      <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-6 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:px-14">
        {/* Photograph with an offset gold frame */}
        <Reveal className="relative mx-auto w-full max-w-md pb-7 lg:max-w-none">
          <div className="pointer-events-none absolute bottom-0 -end-5 top-7 h-[calc(100%-1.75rem)] w-full border border-gold-500 lg:-end-7" />
          <div className="relative aspect-[4/5] overflow-hidden bg-cream-200">
            <img
              src={images.story}
              alt={
                lang === "ar"
                  ? "كيس هدايا ذا كيج مع بخور عبق المسك ومرش Eagle"
                  : "The Cage gift bag with Abaq Al Misk bakhoor and the Eagle spray"
              }
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 start-6 flex max-w-[85%] items-center gap-3 bg-cream-50 py-4 pe-6 ps-4 shadow-soft">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-900 text-gold-300">
              <SparkIcon className="h-5 w-5" />
            </span>
            <p className="text-sm leading-snug text-ink-900">{t.story.badge}</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>{t.story.eyebrow}</Eyebrow>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-[clamp(2.5rem,4.6vw,3.75rem)] leading-[1.06] tracking-[-0.01em] text-ink-900">
              <span className="block">{t.story.title1}</span>
              <span className="block">{t.story.title2}</span>
            </h2>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-7 max-w-xl text-lg leading-[1.75] text-ink-700">{t.story.p1}</p>
            <p className="mt-4 max-w-xl text-lg leading-[1.75] text-ink-500">{t.story.p2}</p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-y border-ink-900/10 py-7">
              {t.story.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-4xl lining-nums tabular-nums text-ink-900 lg:text-5xl">{stat.value}</p>
                  <p className="mt-2 text-sm leading-snug text-ink-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={400} className="mt-10">
            <Button onClick={() => shopCategory("perfumes")}>{t.story.cta}</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
