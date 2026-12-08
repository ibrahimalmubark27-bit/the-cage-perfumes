import { images } from "../assets/images";
import type { Category } from "../data/products";
import { useStore, type ShopCategory } from "../store";
import { LongArrowIcon } from "./Icons";
import { Reveal } from "./ui";

const ITEMS: { category: Category; image: string }[] = [
  { category: "perfumes", image: images.catPerfumes },
  { category: "incense", image: images.catIncense },
  { category: "gifts", image: images.catGifts },
];

export function Categories() {
  const { t, shopCategory } = useStore();

  return (
    <section id="collections" className="scroll-mt-16 bg-cream-50 py-8 lg:scroll-mt-[clamp(84px,7vw,104px)] lg:py-10">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-[6vw]">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-11">
          {ITEMS.map((item, i) => {
            const copy = t.collections.items[item.category];
            return (
              <Reveal key={item.category} delay={i * 120}>
                <button
                  type="button"
                  onClick={() => shopCategory(item.category as ShopCategory)}
                  className="group block w-full text-start"
                >
                  <div className="relative aspect-[1.1] overflow-hidden rounded-[22px] bg-cream-200">
                    <img
                      src={item.image}
                      alt={copy.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 lg:mt-8">
                    <h3 className="font-display text-[2.3rem] font-medium leading-none text-ink-900 lg:text-[2.85rem]">
                      {copy.title}
                    </h3>
                    <span className="rtl:-scale-x-100">
                      <LongArrowIcon className="h-4 w-10 text-gold-500 transition-transform duration-300 ease-out-expo group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
