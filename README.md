# The Cage Perfumes — موقع متجر عطور فاخر

واجهة متجر إلكتروني لعلامة **The Cage Perfumes**: عطور مميزة، عود وبخور، وأطقم هدايا.
الموقع بني بمزايا المتجر الكامل (سلة شراء، بحث، تبويبات منتجات، نشرة بريدية) ويدعم
**العربية (RTL) والإنجليزية** بتبديل فوري.

> English: a bilingual (AR/EN) luxury-fragrance storefront built with React 19, Vite 7,
> Tailwind CSS 4 and TypeScript. The production build is a single self-contained
> `dist/index.html` (fonts and images inlined) and is deployed to GitHub Pages.

## التقنيات

| الطبقة | التقنية |
| --- | --- |
| الواجهة | React 19 + TypeScript |
| البناء | Vite 7 + `vite-plugin-singlefile` |
| التنسيق | Tailwind CSS 4 (نظام تصميم: رخام عاجي، ذهبي، أسود حبري) |
| الخطوط | Playfair Display / Poppins (لاتيني) — Amiri / Tajawal (عربي)، محلية عبر Fontsource |

## التشغيل محليًا

```bash
npm install
npm run dev        # http://localhost:5173
```

## البناء للإنتاج

```bash
npm run build      # يُنتج dist/index.html — ملف واحد مستقل (صور وخطوط مضمّنة)
npm run preview    # معاينة نسخة الإنتاج
```

## النشر على GitHub Pages

المستودع يتضمن سير عمل جاهزًا (`.github/workflows/deploy.yml`) ينشر الموقع تلقائيًا
عند كل دفعة إلى الفرع `main`:

1. أنشئ مستودعًا فارغًا على GitHub (بدون README أو `.gitignore`).
2. من مجلد المشروع:
   ```bash
   git remote add origin https://github.com/<USERNAME>/<REPO>.git
   git push -u origin main
   ```
3. في إعدادات المستودع: **Settings → Pages → Source: GitHub Actions**.
4. بعد انتهاء السير (تبويب **Actions**) يصبح الموقع متاحًا على:
   `https://<USERNAME>.github.io/<REPO>/`

## هيكل المشروع

```
src/
  App.tsx                 تركيب الصفحة
  index.css               نظام التصميم (ألوان، خطوط، حركات)
  i18n.ts                 نصوص العربية والإنجليزية
  store.tsx               سلة الشراء، اللغة، الحالات العامة
  data/products.ts        المنتجات والأسعار والأحجام
  assets/logo.svg         شعار العلامة
  components/             الهيدر، Hero، الأقسام، السلة، البحث، نافذة المنتج ...
```

## المزايا

- شعار العلامة مطابق للتصميم، مركّب على قنينة الـ Hero والقنينة الشفافة.
- سلة شراء كاملة (أحجام، كميات، شحن مجاني فوق 500 ر.س، إتمام طلب) محفوظة في المتصفح.
- بحث فوري بالعربية والإنجليزية، تبويبات للمجموعات، نافذة تفاصيل المنتج.
- هيدر يتقلّص عند التمرير، تمييز الرابط النشط، حركات ظهور للنصوص تحترم تقليل الحركة.
