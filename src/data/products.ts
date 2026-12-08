import { images } from "../assets/images";

export type Category = "perfumes" | "incense" | "gifts";
export type Badge = "new" | "bestseller" | "limited";

export interface Size {
  label: string;
  multiplier: number;
  default?: boolean;
}

export interface Product {
  id: string;
  category: Category;
  name: string;
  nameAr: string;
  notes: string;
  notesAr: string;
  description: string;
  descriptionAr: string;
  /** Price of the full size, in SAR */
  price: number;
  image: string;
  badge?: Badge;
  rating: number;
  sizes: Size[];
}

const edp = (): Size[] => [
  { label: "30 ml", multiplier: 0.6 },
  { label: "50 ml", multiplier: 0.8, default: true },
  { label: "100 ml", multiplier: 1 },
];

export const products: Product[] = [
  {
    id: "oud-royal",
    category: "perfumes",
    name: "Oud Royal",
    nameAr: "عود رويال",
    notes: "Smoky oud, saffron, amber",
    notesAr: "عود دخاني، زعفران، عنبر",
    description:
      "A regal oud wrapped in smoky saffron and warm amber. Bold on arrival, unforgettable on the skin.",
    descriptionAr: "عود ملكي يلتفّه الزعفران الدخاني والعنبر الدافئ. حاضر بقوة، ولا يُنسى على البشرة.",
    price: 680,
    image: images.oudRoyal,
    badge: "bestseller",
    rating: 4.9,
    sizes: edp(),
  },
  {
    id: "rose-musk",
    category: "perfumes",
    name: "Rose Musk of Taif",
    nameAr: "مسك الورد الطائفي",
    notes: "Taif rose, white musk, pink pepper",
    notesAr: "ورد طائفي، مسك أبيض، فلفل وردي",
    description:
      "Dawn-picked Taif rose over a veil of white musk and a whisper of pink pepper. Soft, luminous, feminine.",
    descriptionAr: "ورد طائفي يُقطف عند الفجر فوق ستار من المسك الأبيض ولمسة من الفلفل الوردي. ناعم ومضيء.",
    price: 560,
    image: images.roseMusk,
    badge: "new",
    rating: 4.8,
    sizes: edp(),
  },
  {
    id: "midnight-oud",
    category: "perfumes",
    name: "Midnight Oud",
    nameAr: "عود منتصف الليل",
    notes: "Black oud, leather, dark vanilla",
    notesAr: "عود داكن، جلد، فانيليا سوداء",
    description: "Black oud, supple leather and dark vanilla meet in a fragrance made for the late hours.",
    descriptionAr: "عود داكن وجلد ناعم وفانيليا سوداء تلتقي في عطر صُنع للساعات المتأخرة.",
    price: 790,
    image: images.midnight,
    badge: "limited",
    rating: 4.9,
    sizes: edp(),
  },
  {
    id: "cashmere-vanilla",
    category: "perfumes",
    name: "Cashmere Vanilla",
    nameAr: "فانيليا الكشمير",
    notes: "Vanilla, sandalwood, tonka bean",
    notesAr: "فانيليا، خشب الصندل، التونكا",
    description: "Madagascan vanilla, creamy sandalwood and tonka bean — comfort, bottled in gold.",
    descriptionAr: "فانيليا مدغشقر وخشب الصندل الكريمي وحبوب التونكا — دفءٌ مُعبّأ في قنينة من ذهب.",
    price: 490,
    image: images.cashmere,
    rating: 4.7,
    sizes: edp(),
  },
  {
    id: "discovery-trio",
    category: "perfumes",
    name: "Discovery Trio",
    nameAr: "ثلاثية الاكتشاف",
    notes: "Oud, Vanilla & Musk — 3 × 15 ml",
    notesAr: "عود، فانيليا ومسك — 3 × 15 مل",
    description:
      "Three 15 ml signatures — Oud, Vanilla and Musk — to find your favourite before choosing the full bottle.",
    descriptionAr: "ثلاثة عطور بسعة 15 مل — عود وفانيليا ومسك — لتكتشف عطرك المفضل قبل اختيار القنينة الكاملة.",
    price: 320,
    image: images.catPerfumes,
    badge: "bestseller",
    rating: 4.8,
    sizes: [{ label: "3 × 15 ml", multiplier: 1, default: true }],
  },
  {
    id: "royal-bakhoor",
    category: "incense",
    name: "Royal Al Bakhoor",
    nameAr: "البخور الملكي",
    notes: "Agarwood, rose, amber resin",
    notesAr: "عود، ورد، صمغ العنبر",
    description:
      "Hand-blended agarwood chips, Taif rose and amber resin, rested for forty days. Burned slowly, remembered long.",
    descriptionAr: "رقائق عود وورد طائفي وصمغ عنبر تُمزج يدويًا وترتاح أربعين يومًا. تُحرق ببطء وتبقى في الذاكرة.",
    price: 220,
    image: images.catIncense,
    badge: "bestseller",
    rating: 4.9,
    sizes: [
      { label: "40 g", multiplier: 1, default: true },
      { label: "80 g", multiplier: 1.8 },
    ],
  },
  {
    id: "signature-gift-set",
    category: "gifts",
    name: "Signature Gift Set",
    nameAr: "طقم التوقيع",
    notes: "50 ml fragrance, bakhoor & gold burner",
    notesAr: "عطر 50 مل، بخور ومبخرة ذهبية",
    description:
      "A 50 ml signature fragrance, Royal Al Bakhoor and a gold-plated incense burner, presented in an emerald box.",
    descriptionAr: "عطر بتوقيعنا بسعة 50 مل مع البخور الملكي ومبخرة مطلية بالذهب، في علبة زمرّدية أنيقة.",
    price: 950,
    image: images.catGifts,
    badge: "limited",
    rating: 5,
    sizes: [{ label: "50 ml set", multiplier: 1, default: true }],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function priceFor(product: Product, sizeIndex: number): number {
  const size = product.sizes[sizeIndex] ?? product.sizes[0];
  if (!size) return product.price;
  return Math.round((product.price * size.multiplier) / 10) * 10;
}

export function defaultSizeIndex(product: Product): number {
  const i = product.sizes.findIndex((s) => s.default);
  return i >= 0 ? i : 0;
}
