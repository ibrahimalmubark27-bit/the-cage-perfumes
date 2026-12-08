import { useEffect, useMemo, useRef, useState } from "react";
import { defaultSizeIndex, priceFor, products } from "../data/products";
import { formatPrice } from "../i18n";
import { useEscape, useLockBody, useStore } from "../store";
import { CloseIcon, SearchIcon } from "./Icons";
import { IconButton } from "./ui";

/** Folds Arabic diacritics and letter variants so "عود" matches "العود". */
function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();
}

export function SearchOverlay() {
  const { searchOpen, closeSearch, openProduct, lang, t } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useLockBody(searchOpen);
  useEscape(searchOpen, closeSearch);

  useEffect(() => {
    if (!searchOpen) return;
    setQuery("");
    const id = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(id);
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = normalize(query);
    if (!q) return products;
    return products.filter((p) =>
      [p.name, p.nameAr, p.notes, p.notesAr, p.description, p.descriptionAr, p.category].some((field) =>
        normalize(field).includes(q)
      )
    );
  }, [query]);

  if (!searchOpen) return null;

  const searching = normalize(query).length > 0;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 overflow-y-auto bg-cream-50/[0.97] backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={t.search.title}
    >
      <div className="mx-auto w-full max-w-[1100px] px-6 pb-16 pt-6 sm:px-10">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-600">{t.search.title}</p>
          <IconButton label={t.common.close} onClick={closeSearch}>
            <CloseIcon className="h-6 w-6" />
          </IconButton>
        </div>

        <div className="mt-8 flex items-center gap-4 border-b border-ink-900/20 pb-4 transition-colors duration-300 focus-within:border-gold-500">
          <SearchIcon className="h-6 w-6 shrink-0 text-ink-500" />
          <input
            ref={inputRef}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
            aria-label={t.search.placeholder}
            className="w-full min-w-0 bg-transparent font-display text-3xl text-ink-900 outline-none placeholder:text-ink-300 sm:text-5xl"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label={t.common.close}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream-200 text-ink-900 transition-colors duration-200 hover:bg-ink-900 hover:text-cream-50"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="me-2 text-xs font-medium uppercase tracking-[0.2em] text-ink-500">{t.search.hint}</span>
          {t.search.popular.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="rounded-full border border-ink-900/15 px-4 py-2 text-sm text-ink-700 transition-colors duration-200 hover:border-gold-500 hover:text-gold-600 active:scale-95"
            >
              {term}
            </button>
          ))}
        </div>

        {searching && results.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-3xl text-ink-900">{t.search.empty}</p>
          </div>
        ) : (
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((product) => (
              <li key={product.id}>
                <button
                  type="button"
                  onClick={() => openProduct(product)}
                  className="group flex w-full items-center gap-4 rounded-xl bg-cream-100 p-3 text-start transition-colors duration-200 hover:bg-cream-200"
                >
                  <img
                    src={product.image}
                    alt=""
                    className="h-20 w-20 shrink-0 rounded-lg bg-cream-200 object-cover transition-transform duration-500 ease-out-expo group-hover:scale-105"
                  />
                  <span className="min-w-0">
                    <span className="block truncate font-display text-2xl leading-tight text-ink-900">
                      {lang === "ar" ? product.nameAr : product.name}
                    </span>
                    <span className="mt-1.5 block text-sm tabular-nums text-ink-500">
                      {formatPrice(priceFor(product, defaultSizeIndex(product)), lang)}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
