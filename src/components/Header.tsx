import { useEffect, useRef, useState } from "react";
import { useEscape, useLockBody, useStore } from "../store";
import { cn } from "../utils/cn";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon, UserIcon } from "./Icons";
import { Logo } from "./Logo";
import { IconButton } from "./ui";

/** Sections inside <main>, in display order → navigation item they belong to. */
const NAV_BY_SECTION = ["home", "home", "home", "collections", "shop", "shop", "about", "about", "about"];

export function Header() {
  const { t, lang, setLang, cartCount, openCart, openSearch, openAccount, scrollTo } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [bump, setBump] = useState(false);
  const previousCount = useRef(cartCount);

  const closeMenu = () => setMenuOpen(false);
  useLockBody(menuOpen);
  useEscape(menuOpen, closeMenu);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy — highlight the section currently crossing the middle of the viewport.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = sections.indexOf(entry.target as HTMLElement);
          setActive(NAV_BY_SECTION[index] ?? "home");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Little "pop" on the bag icon whenever something is added.
  useEffect(() => {
    const grew = cartCount > previousCount.current;
    previousCount.current = cartCount;
    if (!grew) return;
    setBump(true);
    const id = window.setTimeout(() => setBump(false), 450);
    return () => window.clearTimeout(id);
  }, [cartCount]);

  const links = [
    { id: "home", label: t.nav.home },
    { id: "shop", label: t.nav.shop },
    { id: "collections", label: t.nav.collections },
    { id: "about", label: t.nav.about },
  ];

  const go = (id: string) => {
    setMenuOpen(false);
    scrollTo(id);
  };

  const toggleLang = () => setLang(lang === "en" ? "ar" : "en");
  const toggleFont = lang === "en" ? { fontFamily: '"Tajawal", "Segoe UI", sans-serif' } : undefined;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300",
          scrolled ? "bg-cream-100/92 shadow-[0_1px_0_0_rgb(27_25_22/0.09)] backdrop-blur-md" : "header--over-hero bg-transparent"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1680px] items-center justify-between gap-4 px-5 transition-[height] duration-300 ease-out-expo sm:px-8 lg:pe-[5vw] lg:ps-[8.5vw]",
            scrolled ? "h-16 lg:h-[clamp(84px,7vw,104px)]" : "h-[72px] lg:h-[clamp(104px,10.5vw,152px)]"
          )}
        >
          <button
            type="button"
            onClick={() => go("home")}
            className="shrink-0 text-ink-900 transition-opacity duration-200 hover:opacity-75"
            aria-label="The Cage Perfumes"
          >
            <Logo
              className={cn(
                "transition-[height] duration-300 ease-out-expo",
                scrolled ? "h-12 lg:h-[clamp(72px,6.2vw,92px)]" : "h-[56px] lg:h-[clamp(92px,9.4vw,136px)]"
              )}
            />
          </button>

          <nav className="hidden items-center gap-9 lg:flex xl:gap-12" aria-label="Primary">
            {links.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                aria-current={active === link.id ? "page" : undefined}
                className={cn(
                  "relative py-2.5 text-[17px] text-ink-900 transition-colors duration-200 hover:text-gold-600 lg:text-[20px]",
                  "after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:origin-left after:bg-ink-900 after:transition-transform after:duration-300 after:ease-out-expo rtl:after:origin-right",
                  active === link.id ? "after:scale-x-100" : "after:scale-x-0"
                )}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-0 sm:gap-1 lg:gap-3">
            <IconButton label={t.common.search} onClick={openSearch}>
              <SearchIcon className="h-[26px] w-[26px]" strokeWidth={1.4} />
            </IconButton>
            <IconButton label={t.common.account} onClick={openAccount} className="hidden sm:inline-flex">
              <UserIcon className="h-[26px] w-[26px]" strokeWidth={1.4} />
            </IconButton>
            <IconButton label={t.cart.title} onClick={openCart}>
              <BagIcon className={cn("h-[26px] w-[26px] transition-transform duration-300", bump && "scale-125")} strokeWidth={1.4} />
              {cartCount > 0 && (
                <span className="absolute -end-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink-900 px-1 text-[11px] font-medium tabular-nums text-cream-50">
                  {cartCount}
                </span>
              )}
            </IconButton>
            <button
              type="button"
              onClick={toggleLang}
              lang={lang === "en" ? "ar" : "en"}
              style={toggleFont}
              className="ms-2 px-1 text-[17px] text-ink-900 transition-colors duration-200 hover:text-gold-600 active:scale-95 lg:ms-4 lg:text-[19px]"
            >
              {t.common.toggleLang}
            </button>
            <IconButton label={t.common.menu} onClick={() => setMenuOpen(true)} className="lg:hidden">
              <MenuIcon className="h-7 w-7" strokeWidth={1.4} />
            </IconButton>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      <div
        className={cn(
          "fixed inset-0 z-50 flex flex-col bg-cream-100 transition-[opacity,visibility] duration-300 lg:hidden",
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        )}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="flex h-[72px] shrink-0 items-center justify-between px-5 text-ink-900">
          <Logo className="h-[58px]" />
          <IconButton label={t.common.close} onClick={closeMenu}>
            <CloseIcon className="h-6 w-6" />
          </IconButton>
        </div>

        <nav className="flex flex-1 flex-col justify-center px-8" aria-label="Mobile">
          {links.map((link, i) => (
            <button
              key={link.id}
              type="button"
              onClick={() => go(link.id)}
              className={cn(
                "flex items-center justify-between border-b border-ink-900/10 py-5 text-start font-display text-4xl text-ink-900 transition-all duration-500 ease-out-expo",
                menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              )}
              style={{ transitionDelay: menuOpen ? `${80 + i * 60}ms` : "0ms" }}
            >
              {link.label}
              {active === link.id && <span className="h-[2px] w-10 bg-ink-900" />}
            </button>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3 px-8 pb-10">
          <button
            type="button"
            onClick={toggleLang}
            style={toggleFont}
            className="flex-1 border border-ink-900/20 py-3.5 text-sm text-ink-900 transition-colors active:bg-cream-200"
          >
            {t.common.toggleLang}
          </button>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openAccount();
            }}
            className="flex-1 bg-ink-900 py-3.5 text-sm text-cream-50 transition-colors active:bg-ink-700"
          >
            {t.common.account}
          </button>
        </div>
      </div>
    </>
  );
}
