import { useState } from "react";
import { defaultSizeIndex, priceFor, sizeAt, wasFor, type Product } from "../data/products";
import { formatPrice } from "../i18n";
import { useStore } from "../store";
import { cn } from "../utils/cn";
import { BagIcon, CheckIcon, CloseIcon, MinusIcon, PlusIcon } from "./Icons";
import { Modal } from "./Modal";
import { Button, Stars } from "./ui";

const LABEL = "text-xs font-medium uppercase tracking-[0.2em] text-ink-500";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 9,
  increaseLabel,
  decreaseLabel,
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  increaseLabel: string;
  decreaseLabel: string;
}) {
  const stepBtn =
    "flex h-11 w-11 items-center justify-center text-ink-900 transition-colors duration-200 hover:text-gold-600 disabled:opacity-30";
  return (
    <div className="inline-flex items-center rounded-full border border-ink-900/15 bg-cream-50">
      <button
        type="button"
        className={stepBtn}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={decreaseLabel}
      >
        <MinusIcon className="h-4 w-4" />
      </button>
      <span className="w-8 text-center text-base tabular-nums text-ink-900" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={stepBtn}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={increaseLabel}
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ProductModal() {
  const { activeProduct, closeProduct } = useStore();

  return (
    <Modal open={!!activeProduct} onClose={closeProduct} label={activeProduct ? activeProduct.name : ""} className="max-w-4xl">
      {activeProduct && <ProductDetails key={activeProduct.id} product={activeProduct} />}
    </Modal>
  );
}

function ProductDetails({ product }: { product: Product }) {
  const { lang, t, addToCart, openCart, closeProduct, notify } = useStore();
  const [sizeIndex, setSizeIndex] = useState(defaultSizeIndex(product));
  const [qty, setQty] = useState(1);

  const name = lang === "ar" ? product.nameAr : product.name;
  const notes = lang === "ar" ? product.notesAr : product.notes;
  const description = lang === "ar" ? product.descriptionAr : product.description;
  const unit = priceFor(product, sizeIndex);
  const total = unit * qty;
  const was = wasFor(product, sizeIndex);
  const photo = sizeAt(product, sizeIndex).image ?? product.image;

  const add = () => {
    addToCart(product, sizeIndex, qty);
    closeProduct();
    notify(t.cart.added, t.cart.viewBag, openCart);
  };

  return (
    <div className="max-h-[92svh] overflow-y-auto rounded-t-3xl bg-cream-50 shadow-lift sm:rounded-3xl md:grid md:max-h-[88vh] md:grid-cols-2 md:overflow-hidden">
      <div className="relative aspect-[4/3] bg-cream-200 md:aspect-auto md:min-h-[540px]">
        <img key={photo} src={photo} alt={name} className="animate-fade-in absolute inset-0 h-full w-full object-cover" />
        {product.badge && (
          <span className="absolute start-5 top-5 bg-cream-50 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-ink-900">
            {t.shop.badges[product.badge]}
          </span>
        )}
      </div>

      <div className="relative p-7 sm:p-9">
        <button
          type="button"
          onClick={closeProduct}
          aria-label={t.common.close}
          className="absolute end-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cream-100 text-ink-900 transition-colors duration-200 hover:bg-ink-900 hover:text-cream-50"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <p className={cn(LABEL, "text-gold-600")}>{t.modal.category[product.category]}</p>
        <h3 className="mt-3 pe-10 font-display text-4xl leading-[1.08] text-ink-900">{name}</h3>

        <div className="mt-3 flex items-center gap-2">
          <Stars value={product.rating} />
          <span className="text-sm tabular-nums text-ink-500">{product.rating.toFixed(1)}</span>
        </div>

        <p className="mt-5 text-base leading-[1.7] text-ink-700">{description}</p>

        <div className="mt-5 rounded-xl bg-cream-100 px-4 py-3">
          <p className={LABEL}>{t.modal.notes}</p>
          <p className="mt-1.5 text-sm text-ink-900">{notes}</p>
        </div>

        <div className="mt-6">
          <p className={LABEL}>{t.modal.size}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((size, i) => (
              <button
                key={size.label}
                type="button"
                onClick={() => setSizeIndex(i)}
                aria-pressed={i === sizeIndex}
                className={cn(
                  "rounded-full border px-5 py-2.5 text-sm transition-all duration-200 active:scale-95",
                  i === sizeIndex
                    ? "border-ink-900 bg-ink-900 text-cream-50"
                    : "border-ink-900/15 text-ink-700 hover:border-gold-500 hover:text-gold-600"
                )}
              >
                {lang === "ar" ? size.labelAr : size.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className={LABEL}>{t.modal.quantity}</p>
            <div className="mt-3">
              <QuantityStepper
                value={qty}
                onChange={setQty}
                increaseLabel={`${t.modal.quantity} +`}
                decreaseLabel={`${t.modal.quantity} −`}
              />
            </div>
          </div>
          <div className="text-end">
            <p className={LABEL}>{t.modal.total}</p>
            {was && (
              <p className="mt-1 text-sm tabular-nums text-ink-500 line-through decoration-[#8c1d24]/70">{formatPrice(was * qty, lang)}</p>
            )}
            <p className="mt-1 font-display text-4xl leading-none lining-nums tabular-nums text-ink-900">{formatPrice(total, lang)}</p>
          </div>
        </div>

        <Button variant="solid" arrow={false} onClick={add} className="mt-7 w-full gap-3">
          <BagIcon className="h-5 w-5" />
          {t.modal.add}
        </Button>

        <p className="mt-4 flex items-center gap-2 text-sm text-ink-500">
          <CheckIcon className="h-4 w-4 shrink-0 text-gold-600" />
          {t.modal.shipping}
        </p>
      </div>
    </div>
  );
}
