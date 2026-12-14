import { images } from "../assets/images";

/** The four shop sections the client asked for, each on its own. */
export type Category = "bakhoor" | "perfumes" | "sprays" | "packages";
export type Badge = "new" | "bestseller" | "limited" | "sale";

export interface Size {
  label: string;
  labelAr: string;
  /** Selling price, in QAR */
  price: number;
  /** Price before the discount, in QAR */
  was?: number;
  /** A photo of this size, when it differs from the product's main photo */
  image?: string;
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
  image: string;
  badge?: Badge;
  rating: number;
  sizes: Size[];
}

const SPRAY_EN = "Fragrance spray for bedding and clothes, and a fixer for your bakhoor.";
const SPRAY_AR = "مرش عطري للمفارش والملابس ومثبّت للبخور.";

const ml500: Size = { label: "500 ml", labelAr: "500 مل", price: 135, was: 150, default: true };
const ml250 = (image: string): Size => ({ label: "250 ml", labelAr: "250 مل", price: 75, image });

export const products: Product[] = [
  // ——— Bakhoor ———
  {
    id: "sehr-al-oud",
    category: "bakhoor",
    name: "Sehr Al Oud",
    nameAr: "سحر العود",
    notes: "Aged oud oil, white oud, sandalwood, patchouli",
    notesAr: "دهن العود المعتّق، دهن العود الأبيض، الصندل، الباتشولي",
    description:
      "The ideal choice for lovers of aged Arabian oud — a blend of aged oud oil, white oud oil, sandalwood and patchouli that gives an Arabian touch of luxury, refinement and warmth.",
    descriptionAr:
      "سحر العود الخيار الأمثل لمحبي العود العربي المعتّق، لاحتوائه على مزيج من دهن العود المعتّق ودهن العود الأبيض والصندل والباتشولي، ليعطي لمسة عربية تشعرك بالفخامة والرقي والدفء.",
    image: images.sehrAloud,
    badge: "bestseller",
    rating: 4.9,
    sizes: [{ label: "50 g", labelAr: "50 جرام", price: 199, was: 260, default: true }],
  },
  {
    id: "abaq-al-misk",
    category: "bakhoor",
    name: "Abaq Al Misk",
    nameAr: "عبق المسك",
    notes: "Rose, amber, musk",
    notesAr: "الورد، العنبر، المسك",
    description:
      "A distinctive, unmatched scent — alluring and luxurious, carrying you to a beautiful feeling of calm. Rose, amber and musk blend into a rich, captivating trail.",
    descriptionAr:
      "بخور عبق المسك ريحة مميزة لا مثيل لها، جذابة وفخمة إلى حد أنها تنقلك إلى إحساس جميل من الروقان والهدوء، لاحتوائه على خليط من الورد والعنبر والمسك لتجعل منه ريحة فوّاحة جذابة ومميزة.",
    image: images.abaqAlmisk,
    badge: "new",
    rating: 4.9,
    sizes: [{ label: "60 g", labelAr: "60 جرام", price: 199, was: 250, default: true }],
  },
  {
    id: "oud-al-bait",
    category: "bakhoor",
    name: "Oud Al Bait",
    nameAr: "عود البيت",
    notes: "Ariani agarwood chips",
    notesAr: "عود أرياني",
    description: "Five tolas of Ariani agarwood chips — the everyday oud for a home that always smells welcoming.",
    descriptionAr: "5 تولات من العود الأرياني — عود البيت اليومي لبيت تفوح منه رائحة الترحيب دائمًا.",
    image: images.audBox,
    badge: "sale",
    rating: 4.8,
    sizes: [{ label: "5 tolas", labelAr: "5 تولات", price: 155, was: 300, default: true }],
  },

  // ——— Perfumes ———
  {
    id: "feather",
    category: "perfumes",
    name: "Feather",
    nameAr: "Feather",
    notes: "Leather, woods, black leather, oud, incense",
    notesAr: "اللذر، الأخشاب، الجلد الأسود، العود، البخور",
    description:
      "A warm leather fragrance for men. A winter scent that takes you into a world of luxury and warmth, where deep woods embrace rich leather and threads of incense lend an aura of mystery and presence. A captivating, warm composition full of character that leaves a deep, unforgettable trail.",
    descriptionAr:
      "عطر رجالي لذر دافئ، يتكوّن من اللذر والأخشاب والجلد الأسود والعود والبخور. عطر شتوي يأخذك إلى عالم من الفخامة والدفء، حيث تتعانق نفحات الأخشاب العميقة مع عبق الجلد الغني، وتنساب خيوط البخور لتمنح العطر هالة من الغموض والهيبة. تركيبة آسرة، دافئة ومفعمة بالشخصية، تترك أثراً عميقاً وحضوراً لا يُنسى.",
    image: images.feather100,
    badge: "new",
    rating: 4.9,
    sizes: [{ label: "100 ml", labelAr: "100 مل", price: 189, default: true }],
  },

  // ——— Sprays ———
  {
    id: "eagle",
    category: "sprays",
    name: "Eagle",
    nameAr: "Eagle",
    notes: "Oud, rose, vanilla — vanilla & rosewood base",
    notesAr: "العود، الورد، الفانيليا — قاعدة الفانيليا وأخشاب الورد",
    description: `${SPRAY_EN} A blend of oud, rose and vanilla over a base of vanilla and rosewood.`,
    descriptionAr: `${SPRAY_AR} يتكوّن من مزيج من العود والورد والفانيليا، وقاعدة العطر تتكوّن من الفانيليا وأخشاب الورد.`,
    image: images.eagle500,
    badge: "bestseller",
    rating: 4.9,
    sizes: [ml500],
  },
  {
    id: "love-bird",
    category: "sprays",
    name: "Love Bird",
    nameAr: "Love Bird",
    notes: "Rose, citrus, gardenia — musk & sandalwood base",
    notesAr: "الورد، الحمضيات، الغاردينيا — قاعدة المسك وخشب الصندل",
    description: `${SPRAY_EN} For her: rose, citrus and an enchanting gardenia over a base of musk and sandalwood.`,
    descriptionAr: `${SPRAY_AR} نسائي، مكوّن من خليط من الورد والحمضيات وزهرة الغاردينيا الساحرة، وقاعدة العطر تحتوي على المسك وخشب الصندل.`,
    image: images.loveBird500,
    rating: 4.8,
    sizes: [ml500],
  },
  {
    id: "seagull",
    category: "sprays",
    name: "Seagull",
    nameAr: "Seagull",
    notes: "Cardamom, cinnamon, green apple, grapefruit — patchouli & sandalwood",
    notesAr: "الهيل، القرفة، التفاح الأخضر، الجريب فروت — الباتشولي وخشب الصندل",
    description: `${SPRAY_EN} Cardamom, cinnamon, green apple and grapefruit over a warm base of patchouli and sandalwood.`,
    descriptionAr: `${SPRAY_AR} يحتوي على مزيج من الهيل والقرفة والتفاح الأخضر والجريب فروت، وقاعدته دافئة تحتوي على أخشاب الباتشولي وخشب الصندل.`,
    image: images.seagull500,
    rating: 4.8,
    sizes: [ml500, ml250(images.seagull250)],
  },
  {
    id: "blue-bird",
    category: "sprays",
    name: "Blue Bird",
    nameAr: "Blue Bird",
    notes: "Musk, lavender, rose, frankincense — rosewood base",
    notesAr: "المسك، الخزامى، الورد، اللبان — قاعدة أخشاب الورد",
    description: `${SPRAY_EN} Musk, lavender, rose and frankincense on a rosewood base — soft as a sea breeze.`,
    descriptionAr: `${SPRAY_AR} يتكوّن من المسك والخزامى والورد واللبان، وقاعدته من أخشاب الورد — ريحة ناعمة كنعومة نسيم البحر.`,
    image: images.blueBird500,
    rating: 4.8,
    sizes: [ml500, ml250(images.blueBird250)],
  },
  {
    id: "flamingo",
    category: "sprays",
    name: "Flamingo",
    nameAr: "Flamingo",
    notes: "Musk, rose, bergamot",
    notesAr: "المسك، الورد، البرغموت",
    description: `${SPRAY_EN} Musk at its heart with rose and bergamot — long-lasting and soft at the same time.`,
    descriptionAr: `${SPRAY_AR} يتكوّن من المسك كمكوّن أساسي مع مزيج من الورد والبرغموت، لتمنحك رائحة ثابتة وناعمة في آنٍ واحد.`,
    image: images.flamingo500,
    rating: 4.8,
    sizes: [ml500, ml250(images.flamingo250)],
  },
  {
    id: "freedom",
    category: "sprays",
    name: "Freedom",
    nameAr: "Freedom",
    notes: "Blackcurrant, saffron, patchouli, amber",
    notesAr: "الكشمش الأسود، الزعفران، الباتشولي، العنبر",
    description: `${SPRAY_EN} Blackcurrant, saffron, patchouli and amber — a rich trail of luxury and elegance.`,
    descriptionAr: `${SPRAY_AR} يتكوّن من مزيج من الكشمش الأسود والزعفران والباتشولي والعنبر، ليمنح رائحة فوّاحة تعكس الفخامة والأناقة في آنٍ واحد.`,
    image: images.freedom500,
    badge: "new",
    rating: 4.9,
    sizes: [ml500],
  },
];

/** Sections whose products have not been sent yet — shown as "coming soon". */
export const COMING_SOON: Category[] = ["packages"];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function sizeAt(product: Product, sizeIndex: number): Size {
  return product.sizes[sizeIndex] ?? product.sizes[0];
}

export function priceFor(product: Product, sizeIndex: number): number {
  return sizeAt(product, sizeIndex).price;
}

export function wasFor(product: Product, sizeIndex: number): number | undefined {
  return sizeAt(product, sizeIndex).was;
}

export function defaultSizeIndex(product: Product): number {
  const i = product.sizes.findIndex((s) => s.default);
  return i >= 0 ? i : 0;
}
