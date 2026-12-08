import { defaultSizeIndex, getProduct, priceFor } from "../data/products";
import { images } from "../assets/images";
import { formatPrice } from "../i18n";
import { useStore } from "../store";
import { Smoke } from "./Effects";
import { Button, Reveal } from "./ui";

/** The bukhoor ritual — a dark, intimate spread with live smoke rising from the burner. */
export function Ritual() {
  const { lang, addToCart, openCart, notify, t } = useStore();
  const rtl = lang === "ar";
  const product = getProduct("royal-bakhoor");

  const steps = rtl
    ? [
        { no: "١", title: "أشعل", text: "ضع قطعة صغيرة على الجمر حتى يبدأ الدخان بالتصاعد." },
        { no: "٢", title: "دع العطر ينتشر", text: "اترك البخور يملأ المجلس لدقائق قبل وصول الضيوف." },
        { no: "٣", title: "رحّب", text: "مرّر المبخرة على الضيوف تحية وكرمًا، كما في عاداتنا." },
      ]
    : [
        { no: "I", title: "Light", text: "Place a single chip on a glowing coal and wait for the first thread of smoke." },
        { no: "II", title: "Let it bloom", text: "Allow the bukhoor to fill the majlis for a few minutes before guests arrive." },
        { no: "III", title: "Welcome", text: "Pass the burner to each guest — a gesture of warmth our grandparents taught us." },
      ];

  const add = () => {
    if (!product) return;
    addToCart(product, defaultSizeIndex(product));
    notify(t.cart.added, t.cart.viewBag, openCart);
  };

  return (
    <section id="ritual" className="relative overflow-hidden bg-ink-900 text-cream-50">
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-[6/5] overflow-hidden lg:aspect-auto lg:min-h-[760px]">
          <img
            src={images.catIncense}
            alt={rtl ? "مبخرة سوداء بغطاء ذهبي مع قطع العود" : "Black bukhoor burner with gold lid beside oud chips"}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[60%_center]"
          />
          <Smoke originX={0.56} originY={0.34} className="mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-ink-900 rtl:lg:bg-gradient-to-l" />
        </div>

        <div className="relative flex items-center px-6 py-16 sm:px-10 lg:px-[6vw] lg:py-24">
          <div className="max-w-xl">
            <Reveal>
              <p className="text-[12px] uppercase tracking-[0.4em] text-gold-300">{rtl ? "طقوس المجلس" : "The Majlis Ritual"}</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 font-display text-[clamp(2.6rem,5vw,4.6rem)] leading-[1.05]">
                {rtl ? "البخور" : "Al Bukhoor"}
                <span className="mt-2 block font-[Amiri] text-[0.7em] text-gold-400">{rtl ? "Al Bukhoor" : "البخور"}</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-[16px] leading-[1.8] text-cream-200/75 lg:text-[17px]">
                {rtl
                  ? "قطع عود مختارة بعناية ومشبّعة بزيوتنا الخاصة، تُعتّق لأسابيع حتى تمنح بيتك رائحة تبقى في ذاكرة كل ضيف."
                  : "Hand-selected oud chips soaked in our signature oils and aged for weeks — so your home carries a scent every guest remembers."}
              </p>
            </Reveal>

            <ol className="mt-10 space-y-6">
              {steps.map((s, i) => (
                <Reveal key={s.no} delay={250 + i * 100}>
                  <li className="flex gap-5 border-t border-cream-50/10 pt-6">
                    <span className="w-8 shrink-0 font-display text-2xl text-gold-400">{s.no}</span>
                    <div>
                      <p className="font-display text-xl">{s.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-cream-200/60">{s.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>

            {product && (
              <Reveal delay={600} className="mt-12 flex flex-wrap items-center gap-6">
                <Button variant="gold" onClick={add} className="btn-sheen">
                  {t.shop.add}
                </Button>
                <span className="font-display text-2xl text-gold-300">{formatPrice(priceFor(product, defaultSizeIndex(product)), lang)}</span>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
