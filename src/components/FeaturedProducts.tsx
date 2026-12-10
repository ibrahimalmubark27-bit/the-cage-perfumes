import { COMING_SOON, defaultSizeIndex, priceFor, products, wasFor, type Badge, type Product } from "../data/products";
import { formatPrice } from "../i18n";
import { useStore, type ShopCategory } from "../store";
import { cn } from "../utils/cn";
import { BagIcon, SparkIcon } from "./Icons";
import { Tilt } from "./Effects";
import { Reveal, SectionHeading, Stars } from "./ui";

const TABS: ShopCategory[] = ["all", "bakhoor", "perfumes", "sprays", "packages"];

const BADGE_STYLES: Record<Badge, string> = {
  new: "bg-cream-50 text-ink-900",
  bestseller: "bg-gold-400 text-ink-900",
  limited: "bg-ink-900 text-cream-50",
  sale: "bg-[#8c1d24] text-cream-50",
};

/** Flex item widths keep 2 / 4 per row and let an incomplete last row sit centred. */
const CARD_WIDTH = "w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]";

export function FeaturedProducts() {
  const { t, category, setCategory } = useStore();
  const list = category === "all" ? products : products.filter((p) => p.category === category);

  return (
    <section id="shop" className="scroll-mt-20 border-t border-cream-200 bg-cream-100 py-16 lg:scroll-mt-[clamp(84px,7vw,104px)] lg:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              align="start"
              eyebrow={t.shop.eyebrow}
              title={t.shop.title}
              text={t.shop.text}
              className="lg:max-w-xl"
            />
          </Reveal>

          <Reveal delay={120}>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.shop.title}>
              {TABS.map((tab) => {
                const selected = category === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setCategory(tab)}
                    className={cn(
                      "rounded-full border px-5 py-2.5 text-sm transition-all duration-300 active:scale-95",
                      selected
                        ? "border-ink-900 bg-ink-900 text-cream-50"
                        : "border-ink-900/15 text-ink-700 hover:border-gold-500 hover:text-gold-600"
                    )}
                  >
                    {t.shop.tabs[tab]}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-12 lg:mt-14">
          {list.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
          {list.length === 0 && category !== "all" && COMING_SOON.includes(category) && (
            <Reveal className="w-full">
              <div className="relative mx-auto flex max-w-xl flex-col items-center overflow-hidden rounded-2xl bg-ink-900 px-8 py-14 text-center text-cream-50">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ background: "radial-gradient(70% 60% at 50% 100%, rgb(201 169 97 / 0.22), transparent 70%)" }}
                />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/60 text-gold-300">
                  <SparkIcon className="h-6 w-6" />
                </span>
                <p className="relative mt-5 font-display text-3xl">{t.shop.soon}</p>
                <p className="relative mt-3 text-sm leading-relaxed text-cream-200/85">{t.shop.soonText}</p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { lang, t, addToCart, openProduct, openCart, notify } = useStore();
  const sizeIndex = defaultSizeIndex(product);
  const name = lang === "ar" ? product.nameAr : product.name;
  const notes = lang === "ar" ? product.notesAr : product.notes;

  const quickAdd = () => {
    addToCart(product, sizeIndex, 1);
    notify(t.cart.added, t.cart.viewBag, openCart);
  };

  return (
    <Reveal delay={(index % 4) * 90} className={CARD_WIDTH}>
      <article className="group">
        <Tilt className="rounded-xl">
        <div
          role="button"
          tabIndex={0}
          aria-label={name}
          onClick={() => openProduct(product)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openProduct(product);
            }
          }}
          className="relative aspect-[4/5] cursor-pointer overflow-hidden rounded-xl bg-cream-200"
        >
          <img
            src={product.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.06]"
          />

          {product.badge && (
            <span
              className={cn(
                "absolute start-4 top-4 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em]",
                BADGE_STYLES[product.badge]
              )}
            >
              {t.shop.badges[product.badge]}
            </span>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              quickAdd();
            }}
            className={cn(
              "absolute inset-x-4 bottom-4 flex items-center justify-center gap-2.5 bg-cream-50 px-4 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ink-900 shadow-soft transition-all duration-300 ease-out-expo hover:bg-ink-900 hover:text-cream-50 active:scale-[0.98]",
              "lg:[@media(hover:hover)]:translate-y-3 lg:[@media(hover:hover)]:opacity-0 lg:[@media(hover:hover)]:group-hover:translate-y-0 lg:[@media(hover:hover)]:group-hover:opacity-100",
              "lg:[@media(hover:hover)]:focus-visible:translate-y-0 lg:[@media(hover:hover)]:focus-visible:opacity-100"
            )}
          >
            <BagIcon className="h-4 w-4" />
            {t.shop.add}
          </button>
        </div>
        </Tilt>

        <div className="mt-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display text-2xl leading-[1.15] text-ink-900">{name}</h3>
            <p className="mt-1.5 text-sm leading-snug text-ink-500">{notes}</p>
          </div>
          <div className="shrink-0 whitespace-nowrap pt-1 text-end tabular-nums">
            <p className="text-base text-ink-900">{formatPrice(priceFor(product, sizeIndex), lang)}</p>
            {wasFor(product, sizeIndex) && (
              <p className="mt-0.5 text-sm text-ink-500 line-through decoration-[#8c1d24]/70">
                {formatPrice(wasFor(product, sizeIndex)!, lang)}
              </p>
            )}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <Stars value={product.rating} />
          <span className="text-xs tabular-nums text-ink-500">{product.rating.toFixed(1)}</span>
        </div>
      </article>
    </Reveal>
  );
}
