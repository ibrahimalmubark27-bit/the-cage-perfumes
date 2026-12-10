import { useStore } from "../store";
import { CheckIcon, FacebookIcon, InstagramIcon, MailIcon, MapPinIcon, PhoneIcon, XSocialIcon } from "./Icons";
import { Logo } from "./Logo";

const HEADING = "font-display text-2xl text-ink-900";

const LINK =
  "relative py-1 text-start text-base text-ink-700 transition-colors duration-200 hover:text-ink-900 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold-500 after:transition-transform after:duration-300 after:ease-out-expo hover:after:scale-x-100 rtl:after:origin-right";

const SOCIAL =
  "flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 text-ink-900 transition-colors duration-200 hover:border-ink-900 hover:bg-ink-900 hover:text-gold-300";

const SHOP_COLUMNS = ["bakhoor", "perfumes", "sprays", "packages"] as const;

export function Footer() {
  const { t, lang, setLang, scrollTo, shopCategory } = useStore();
  const year = new Date().getFullYear();
  const toggleFont = lang === "en" ? { fontFamily: '"Tajawal", "Segoe UI", sans-serif' } : undefined;

  return (
    <footer className="bg-cream-100">
      <div className="mx-auto max-w-[1400px] px-6 pt-16 sm:px-10 lg:px-14 lg:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.2fr] lg:gap-10">
          <div>
            <Logo className="h-[84px] w-auto text-ink-900" />
            <p className="mt-5 max-w-xs text-base leading-[1.7] text-ink-500">{t.footer.blurb}</p>
            <div className="mt-6 flex gap-3">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className={SOCIAL}>
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
              <a href="https://x.com/" target="_blank" rel="noreferrer" aria-label="X" className={SOCIAL}>
                <XSocialIcon className="h-4 w-4" />
              </a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" className={SOCIAL}>
                <FacebookIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <nav aria-label={t.footer.shop}>
            <h3 className={HEADING}>{t.footer.shop}</h3>
            <ul className="mt-5 space-y-3">
              {SHOP_COLUMNS.map((column) => (
                <li key={column}>
                  <button type="button" onClick={() => shopCategory(column)} className={LINK}>
                    {t.shop.tabs[column]}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footer.company}>
            <h3 className={HEADING}>{t.footer.company}</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <button type="button" onClick={() => scrollTo("about")} className={LINK}>
                  {t.footer.links.about}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo("collections")} className={LINK}>
                  {t.nav.collections}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo("testimonials")} className={LINK}>
                  {t.footer.links.testimonials}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => shopCategory("all")} className={LINK}>
                  {t.footer.links.shop}
                </button>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className={HEADING}>{t.footer.contact}</h3>
            <ul className="mt-5 space-y-4 text-base text-ink-700">
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                <span>{t.footer.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="h-5 w-5 shrink-0 text-gold-600" />
                <a href="tel:+966110000000" dir="ltr" className="tabular-nums transition-colors duration-200 hover:text-ink-900">
                  {t.footer.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon className="h-5 w-5 shrink-0 text-gold-600" />
                <a href={`mailto:${t.footer.email}`} dir="ltr" className="transition-colors duration-200 hover:text-ink-900">
                  {t.footer.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                <span>{t.footer.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ink-900/10 py-7 text-sm text-ink-500 sm:flex-row">
          <p>
            © <span className="tabular-nums">{year}</span> The Cage Perfumes. {t.footer.rights}
          </p>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-gold-600" />
              {t.footer.secure}
            </span>
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              lang={lang === "en" ? "ar" : "en"}
              style={toggleFont}
              className="rounded-full border border-ink-900/20 px-3.5 py-1.5 text-sm text-ink-900 transition-colors duration-200 hover:border-gold-500 hover:text-gold-600 active:scale-95"
            >
              {t.common.toggleLang}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
