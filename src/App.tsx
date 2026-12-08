import { useEffect, useState } from "react";
import { AccountModal } from "./components/AccountModal";
import { CartDrawer } from "./components/CartDrawer";
import { Categories } from "./components/Categories";
import { Cursor, Marquee } from "./components/Effects";
import { Intro } from "./components/Intro";
import { Ritual } from "./components/Ritual";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ArrowUpIcon } from "./components/Icons";
import { Newsletter } from "./components/Newsletter";
import { ProductModal } from "./components/ProductModal";
import { SearchOverlay } from "./components/SearchOverlay";
import { Signature } from "./components/Signature";
import { Story } from "./components/Story";
import { Testimonials } from "./components/Testimonials";
import { Toasts } from "./components/Toasts";
import { StoreProvider, useStore } from "./store";
import { cn } from "./utils/cn";

function Site() {
  const { t, lang, scrollTo } = useStore();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-cream-50 text-ink-900">
      <Intro />
      <Cursor />
      <Header />

      {/* Sections sit inside a thin page frame, as in the brand design */}
      <main className="px-3 sm:px-4 lg:px-[1.5vw]">
        <Hero />
        <Features />
        <Marquee
          words={
            lang === "ar"
              ? ["عود", "ورد طائفي", "زعفران", "عنبر", "مسك", "صندل"]
              : ["Oud", "Taif Rose", "Saffron", "Amber", "Musk", "Sandalwood"]
          }
        />
        <Signature />
        <ErrorBoundary inline>
          <Categories />
        </ErrorBoundary>
        <ErrorBoundary inline>
          <FeaturedProducts />
        </ErrorBoundary>
        <ErrorBoundary inline>
          <Ritual />
        </ErrorBoundary>
        <Story />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />

      <ErrorBoundary inline>
        <CartDrawer />
        <SearchOverlay />
        <ProductModal />
        <AccountModal />
        <Toasts />
      </ErrorBoundary>

      <button
        type="button"
        onClick={() => scrollTo("home")}
        aria-label={t.common.top}
        title={t.common.top}
        className={cn(
          "fixed bottom-6 end-6 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-gold-500 bg-cream-50/95 text-ink-900 shadow-soft backdrop-blur transition-all duration-300 ease-out-expo hover:bg-ink-900 hover:text-gold-300 active:scale-95",
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        )}
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUpIcon className="h-5 w-5" />
      </button>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <Site />
      </StoreProvider>
    </ErrorBoundary>
  );
}
