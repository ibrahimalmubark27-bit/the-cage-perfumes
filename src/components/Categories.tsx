import { images } from "../assets/images";
import { COMING_SOON, type Category } from "../data/products";
import { useStore, type ShopCategory } from "../store";
import { LongArrowIcon } from "./Icons";
import { Reveal } from "./ui";

const ITEMS: { category: Category; image: string }[] = [
  { category: "bakhoor", image: images.catBakhoor },
  { category: "perfumes", image: images.catPerfumes },
  { category: "sprays", image: images.catSprays },
  { category: "packages", image: images.catPackages },
];

export function Categories() {
  const { t, shopCategory } = useStore();

  return (
    <section id="collections" className="scroll-mt-16 bg-cream-50 py-8 lg:scroll-mt-[clamp(84px,7vw,104px)] lg:py-10">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-[6vw]">
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-8">
          {ITEMS.map((item, i) => {
            const copy = t.collections.items[item.category];
            return (
              <Reveal key={item.category} delay={(i % 4) * 120}>
                <button
                  type="button"
                  onClick={() => shopCategory(item.category as ShopCategory)}
                  className="group block w-full text-start"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-cream-200 lg:rounded-[22px]">
                    <img
                      src={item.image}
                      alt={copy.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]"
                    />
                    {COMING_SOON.includes(item.category) && (
                      <span className="absolute start-3 top-3 bg-ink-900/85 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-gold-300 backdrop-blur-sm">
                        {t.shop.soon}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 lg:mt-6">
                    <h3 className="font-display text-[1.6rem] font-medium leading-none text-ink-900 sm:text-[2rem] lg:text-[2.3rem]">
                      {copy.title}
                    </h3>
                    <span className="rtl:-scale-x-100">
                      <LongArrowIcon className="h-4 w-8 text-gold-500 lg:w-10 transition-transform duration-300 ease-out-expo group-hover:translate-x-1.5" />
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
