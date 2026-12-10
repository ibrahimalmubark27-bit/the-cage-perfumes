import { getProduct, priceFor } from "../data/products";
import { formatPrice, FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "../i18n";
import { useEscape, useLockBody, useStore } from "../store";
import { cn } from "../utils/cn";
import { BagIcon, CheckIcon, CloseIcon, TrashIcon } from "./Icons";
import { QuantityStepper } from "./ProductModal";
import { Button } from "./ui";

export function CartDrawer() {
  const { cart, cartOpen, closeCart, cartCount, subtotal, updateQty, removeItem, checkout, checkoutDone, orderId, t, lang, scrollTo } =
    useStore();

  useLockBody(cartOpen);
  useEscape(cartOpen, closeCart);

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const offscreen = lang === "ar" ? "-translate-x-full" : "translate-x-full";

  const continueShopping = () => {
    closeCart();
    scrollTo("shop");
  };

  return (
    <div
      className={cn("fixed inset-0 z-50", cartOpen ? "pointer-events-auto" : "pointer-events-none")}
      aria-hidden={!cartOpen}
      inert={!cartOpen}
    >
      <div
        onClick={closeCart}
        className={cn(
          "absolute inset-0 bg-ink-900/50 backdrop-blur-sm transition-opacity duration-500",
          cartOpen ? "opacity-100" : "opacity-0"
        )}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t.cart.title}
        className={cn(
          "absolute end-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-cream-50 shadow-lift transition-transform duration-500 ease-out-expo",
          cartOpen ? "translate-x-0" : offscreen
        )}
      >
        <header className="flex shrink-0 items-center justify-between border-b border-cream-200 px-6 py-5">
          <div className="flex items-baseline gap-3">
            <h2 className="font-display text-3xl leading-none text-ink-900">{t.cart.title}</h2>
            {cartCount > 0 && <span className="text-sm tabular-nums text-ink-500">({cartCount})</span>}
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label={t.common.close}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink-900 transition-colors duration-200 hover:bg-cream-200"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </header>

        {checkoutDone ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="animate-rise flex h-20 w-20 items-center justify-center rounded-full bg-gold-400 text-ink-900">
              <CheckIcon className="h-9 w-9" />
            </span>
            <h3 className="mt-7 font-display text-4xl leading-tight text-ink-900">{t.cart.thankYou}</h3>
            <p className="mt-3 text-sm uppercase tracking-[0.18em] text-ink-500">
              {t.cart.order}{" "}
              <span dir="ltr" className="tabular-nums text-ink-900">
                #{orderId}
              </span>
            </p>
            <p className="mt-5 max-w-xs text-base leading-relaxed text-ink-500">{t.cart.thankYouText}</p>
            <Button className="mt-9" onClick={continueShopping}>
              {t.cart.backToShop}
            </Button>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-cream-200 text-gold-600">
              <BagIcon className="h-9 w-9" strokeWidth={1.2} />
            </span>
            <h3 className="mt-7 font-display text-3xl text-ink-900">{t.cart.empty}</h3>
            <p className="mt-3 max-w-xs text-base leading-relaxed text-ink-500">{t.cart.emptyText}</p>
            <Button className="mt-9" onClick={continueShopping}>
              {t.cart.continue}
            </Button>
          </div>
        ) : (
          <>
            <div className="shrink-0 border-b border-cream-200 bg-cream-100 px-6 py-4">
              <p className="text-sm text-ink-700">
                {remaining > 0 ? t.cart.freeProgress.replace("{x}", formatPrice(remaining, lang)) : t.cart.freeUnlocked}
              </p>
              <div className="mt-3 h-1 overflow-hidden rounded-full bg-cream-300">
                <div
                  className="h-full rounded-full bg-gold-500 transition-[width] duration-700 ease-out-expo"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-cream-200 overflow-y-auto px-6">
              {cart.map((item) => {
                const product = getProduct(item.productId);
                if (!product) return null;
                const size = product.sizes[item.sizeIndex] ?? product.sizes[0];
                const name = lang === "ar" ? product.nameAr : product.name;
                return (
                  <li key={item.key} className="flex gap-4 py-5">
                    <img src={size?.image ?? product.image} alt="" className="h-24 w-20 shrink-0 rounded-lg bg-cream-200 object-cover" />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate font-display text-xl leading-tight text-ink-900">{name}</p>
                          <p className="mt-1 text-sm text-ink-500" dir="auto">
                            {lang === "ar" ? size?.labelAr : size?.label}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`${t.cart.remove} ${name}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-300 transition-colors duration-200 hover:bg-cream-200 hover:text-ink-900"
                        >
                          <TrashIcon className="h-[18px] w-[18px]" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                        <QuantityStepper
                          value={item.qty}
                          onChange={(next) => updateQty(item.key, next)}
                          increaseLabel={`${t.modal.quantity} +`}
                          decreaseLabel={`${t.modal.quantity} −`}
                        />
                        <span className="text-base tabular-nums text-ink-900">
                          {formatPrice(priceFor(product, item.sizeIndex) * item.qty, lang)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <footer className="shrink-0 border-t border-cream-200 bg-cream-100 px-6 py-5">
              <dl className="space-y-2 text-base">
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-500">{t.cart.subtotal}</dt>
                  <dd className="tabular-nums text-ink-900">{formatPrice(subtotal, lang)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-500">{t.cart.shipping}</dt>
                  <dd className="tabular-nums text-ink-900">
                    {shipping === 0 ? t.cart.free : formatPrice(shipping, lang)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-cream-300 pt-3">
                  <dt className="font-display text-2xl text-ink-900">{t.cart.total}</dt>
                  <dd className="font-display text-2xl lining-nums tabular-nums text-ink-900">{formatPrice(total, lang)}</dd>
                </div>
              </dl>
              <Button variant="solid" className="mt-5 w-full" onClick={checkout}>
                {t.cart.checkout}
              </Button>
              <button
                type="button"
                onClick={continueShopping}
                className="mt-4 w-full py-2 text-sm text-ink-500 underline-offset-4 transition-colors duration-200 hover:text-ink-900 hover:underline"
              >
                {t.cart.continue}
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
