import { useEffect, useState } from "react";
import { COMING_SOON, defaultSizeIndex, priceFor, products, wasFor, type Badge, type Category, type Product } from "../data/products";
import { formatPrice } from "../i18n";
import { useStore } from "../store";
import { cn } from "../utils/cn";
import { BagIcon, SparkIcon } from "./Icons";
import { Tilt } from "./Effects";
import { Reveal, SectionHeading, Stars } from "./ui";

const BADGE_STYLES: Record<Badge, string> = {
  new: "bg-cream-50 text-ink-900",
  bestseller: "bg-gold-400 text-ink-900",
  limited: "bg-ink-900 text-cream-50",
  sale: "bg-[#8c1d24] text-cream-50",
};

/** Flex item widths keep 2 / 4 per row and let an incomplete last row sit centred. */
const CARD_WIDTH = "w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]";

/** Shop sections, in the order the client asked for — each one has its own heading and anchor. */
const SECTIONS: Category[] = ["bakhoor", "perfumes", "sprays", "packages"];

const SECTION_ICON: Record<Category, string> = {
  bakhoor: "۞",
  perfumes: "✦",
  sprays: "❋",
  packages: "❖",
};

export function FeaturedProducts() {
  const { t, scrollTo } = useStore();
  const [current, setCurrent] = useState<Category>("bakhoor");

  // Highlight the section the shopper is currently looking at.
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      let next: Category = SECTIONS[0];
      for (const c of SECTIONS) {
        const el = document.getElementById(`shop-${c}`);
        if (el && el.getBoundingClientRect().top <= line) next = c;
      }
      setCurrent(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="shop" className="scroll-mt-20 border-t border-cream-200 bg-cream-100 py-16 lg:scroll-mt-[clamp(84px,7vw,104px)] lg:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <Reveal>
          <SectionHeading eyebrow={t.shop.eyebrow} title={t.shop.title} text={t.shop.text} />
        </Reveal>

        {/* Section index — always tells the shopper where each kind of product lives */}
        <nav
          aria-label={t.shop.title}
          className="sticky top-16 z-20 -mx-6 mt-10 border-y border-cream-200 bg-cream-100/95 px-6 py-3 backdrop-blur-md sm:-mx-10 sm:px-10 lg:top-[clamp(84px,7vw,104px)] lg:-mx-14 lg:px-14"
        >
          <div className="no-scrollbar flex justify-start gap-2 overflow-x-auto sm:justify-center">
            {SECTIONS.map((c) => {
              const count = products.filter((p) => p.category === c).length;
              const selected = current === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => scrollTo(`shop-${c}`)}
                  aria-current={selected ? "true" : undefined}
                  className={cn(
                    "flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm transition-all duration-300 active:scale-95",
                    selected
                      ? "border-ink-900 bg-ink-900 text-cream-50"
                      : "border-ink-900/15 text-ink-700 hover:border-gold-500 hover:text-gold-600"
                  )}
                >
                  <span className={selected ? "text-gold-300" : "text-gold-500"}>{SECTION_ICON[c]}</span>
                  {t.shop.tabs[c]}
                  <span className={cn("text-xs tabular-nums", selected ? "text-cream-200/70" : "text-ink-300")}>
                    {COMING_SOON.includes(c) && count === 0 ? t.shop.soon : count}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {SECTIONS.map((c, si) => {
          const list = products.filter((p) => p.category === c);
          const copy = t.collections.items[c];
          return (
            <div
              key={c}
              id={`shop-${c}`}
              className="scroll-mt-[136px] pt-14 lg:scroll-mt-[calc(clamp(84px,7vw,104px)+76px)] lg:pt-20"
            >
              <Reveal>
                <div className="flex items-end justify-between gap-6 border-b border-ink-900/10 pb-5">
                  <div className="flex items-center gap-4">
                    <span className="font-display text-4xl leading-none text-gold-500 tabular-nums lg:text-5xl">
                      0{si + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-3xl leading-none text-ink-900 lg:text-[2.6rem]">{copy.title}</h3>
                      <p className="mt-2 text-sm text-ink-500">{copy.text}</p>
                    </div>
                  </div>
                  {list.length > 0 && (
                    <span className="hidden shrink-0 text-xs uppercase tracking-[0.2em] text-ink-500 sm:block">
                      {list.length} {t.shop.items}
                    </span>
                  )}
                </div>
              </Reveal>

              <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-12">
                {list.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
                {list.length === 0 && (
                  <Reveal className="w-full">
                    <div className="relative mx-auto flex max-w-xl flex-col items-center overflow-hidden rounded-2xl bg-ink-900 px-8 py-12 text-center text-cream-50">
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
          );
        })}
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
