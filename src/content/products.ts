export type CategoryId = "senator" | "kaftan" | "shirts";

export type Img = { src: string; alt: string; position?: string };

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  featured?: boolean;
  /** Price in naira. Leave undefined to show "Price on request". */
  price?: number;
  images: Img[];
  description: string;
  details: string[];
};

export const categories: { id: CategoryId; label: string; blurb: string; image: Img }[] = [
  { id: "senator", label: "Senators", blurb: "Clean lines, loud details", image: { src: "/images/cat-senator.webp", alt: "Wine senator with gold leaf embroidery under the Big Joe Stitches logo" } },
  { id: "kaftan", label: "Kaftans & Sets", blurb: "Full-length, two-piece and family", image: { src: "/images/cat-kaftan.webp", alt: "Ivory long kaftan" } },
  { id: "shirts", label: "Shirts & Tailoring", blurb: "Prints, shirts and sharp looks", image: { src: "/images/cat-shirts.webp", alt: "The Executive look on marble stairs" } },
];

export const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)?.label ?? id;

export const formatPrice = (price?: number) =>
  price ? new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(price) : "Price on request";

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const products: Product[] = [
  {
    slug: "azure-zigzag-senator",
    name: "Azure Zigzag Senator",
    category: "senator",
    featured: true,
    images: [
      { src: "/images/p/azure-zigzag-senator-1.webp", alt: "Azure Zigzag Senator" },
      { src: "/images/p/azure-zigzag-senator-2.webp", alt: "Azure Zigzag Senator \u2014 view 2" },
      { src: "/images/p/azure-zigzag-senator-3.webp", alt: "Azure Zigzag Senator \u2014 view 3" },
    ],
    description: "Sky-blue senator with a navy checker-stitch placket and hand-placed zigzag embroidery on the pockets in gold, white and navy.",
    details: ["Checker-stitch placket", "Zigzag embroidered chest & hip pockets", "Matching trousers available", "Made to your measurements"],
  },
  {
    slug: "wine-gold-leaf-senator",
    name: "Wine Gold-Leaf Senator",
    category: "senator",
    featured: true,
    images: [
      { src: "/images/p/wine-gold-leaf-senator-1.webp", alt: "Wine Gold-Leaf Senator" },
      { src: "/images/p/wine-gold-leaf-senator-2.webp", alt: "Wine Gold-Leaf Senator \u2014 view 2" },
      { src: "/images/p/wine-gold-leaf-senator-3.webp", alt: "Wine Gold-Leaf Senator \u2014 view 3" },
    ],
    description: "Deep wine tonal-stripe senator finished with gold leaf embroidery running down the placket and across three pockets.",
    details: ["Tonal-stripe fabric", "Gold leaf embroidery", "Three embroidered pockets", "Matching trousers included"],
  },
  {
    slug: "mustard-crystal-senator",
    name: "Mustard Crystal Senator",
    category: "senator",
    featured: true,
    images: [
      { src: "/images/p/mustard-crystal-senator-1.webp", alt: "Mustard Crystal Senator" },
      { src: "/images/p/mustard-crystal-senator-2.webp", alt: "Mustard Crystal Senator \u2014 view 2" },
      { src: "/images/p/mustard-crystal-senator-3.webp", alt: "Mustard Crystal Senator \u2014 view 3" },
    ],
    description: "Mustard senator with twin columns of iridescent crystal motifs set by hand along the front. Built for the owambe spotlight.",
    details: ["Hand-set crystal embellishment", "Clean round neckline", "Concealed placket", "Made to your measurements"],
  },
  {
    slug: "espresso-jewel-tab-senator",
    name: "Espresso Jewel-Tab Senator",
    category: "senator",
    featured: true,
    images: [
      { src: "/images/p/espresso-jewel-tab-senator-1.webp", alt: "Espresso Jewel-Tab Senator" },
      { src: "/images/p/espresso-jewel-tab-senator-2.webp", alt: "Espresso Jewel-Tab Senator \u2014 view 2" },
      { src: "/images/p/espresso-jewel-tab-senator-3.webp", alt: "Espresso Jewel-Tab Senator \u2014 view 3" },
    ],
    description: "Dark espresso senator with gold piping and three angled tabs fastened with jewelled flower buttons. Matching cap available.",
    details: ["Gold piping detail", "Jewelled flower buttons", "Angled tab straps", "Matching cap on request"],
  },
  {
    slug: "father-and-son-espresso-set",
    name: "Father & Son Espresso Set",
    category: "kaftan",
    featured: true,
    images: [
      { src: "/images/p/father-and-son-espresso-set-1.webp", alt: "Father & Son Espresso Set" },
      { src: "/images/p/father-and-son-espresso-set-2.webp", alt: "Father & Son Espresso Set \u2014 view 2" },
      { src: "/images/p/father-and-son-espresso-set-3.webp", alt: "Father & Son Espresso Set \u2014 view 3" },
    ],
    description: "The jewel-tab espresso senator cut twice \u2014 once for you, once for the little one. Matching outfits for naming ceremonies, weddings and Sallah.",
    details: ["Adult + child pieces", "Gold piping & jewelled buttons", "Sizes for all ages", "Made to both sets of measurements"],
  },
  {
    slug: "ebony-tree-senator",
    name: "Ebony Tree Senator",
    category: "senator",
    featured: true,
    images: [
      { src: "/images/p/ebony-tree-senator-1.webp", alt: "Ebony Tree Senator" },
      { src: "/images/p/ebony-tree-senator-2.webp", alt: "Ebony Tree Senator \u2014 view 2" },
    ],
    description: "Black senator with crisp white tree-branch embroidery framed on the placket and pocket. Quiet, graphic and sharp.",
    details: ["Tree-branch embroidery", "Framed pocket detail", "Black-on-white contrast", "Made to your measurements"],
  },
  {
    slug: "bronze-skyline-jacquard",
    name: "Bronze Skyline Jacquard",
    category: "kaftan",
    featured: true,
    images: [
      { src: "/images/p/bronze-skyline-jacquard-1.webp", alt: "Bronze Skyline Jacquard" },
      { src: "/images/p/bronze-skyline-jacquard-2.webp", alt: "Bronze Skyline Jacquard \u2014 view 2" },
      { src: "/images/p/bronze-skyline-jacquard-3.webp", alt: "Bronze Skyline Jacquard \u2014 view 3" },
    ],
    description: "Bronze satin-jacquard kaftan top with black skyline and geometric embroidery panels. Catches every light in the room.",
    details: ["Satin jacquard fabric", "Embroidered skyline panels", "Black piped neckline", "Made to your measurements"],
  },
  {
    slug: "sand-leaf-senator",
    name: "Sand Leaf Senator",
    category: "senator",
    images: [
      { src: "/images/p/sand-leaf-senator-1.webp", alt: "Sand Leaf Senator" },
      { src: "/images/p/sand-leaf-senator-2.webp", alt: "Sand Leaf Senator \u2014 view 2" },
    ],
    description: "Soft sand-coloured senator with a fine brown leaf-and-circle embroidery on the pockets. Easy, clean, everyday.",
    details: ["Leaf-and-circle embroidery", "Lightweight fabric", "Relaxed fit", "Made to your measurements"],
  },
  {
    slug: "emerald-bear-set",
    name: "Emerald Bear Set",
    category: "senator",
    featured: true,
    images: [
      { src: "/images/p/emerald-bear-set-1.webp", alt: "Emerald Bear Set" },
      { src: "/images/p/emerald-bear-set-2.webp", alt: "Emerald Bear Set \u2014 view 2" },
      { src: "/images/p/emerald-bear-set-3.webp", alt: "Emerald Bear Set \u2014 view 3" },
    ],
    description: "Kelly-green senator two-piece with framed white bear appliqu\u00e9s on the chest and hip pockets. Playful, loud, unmistakable.",
    details: ["Two-piece set", "Bear appliqu\u00e9 pockets", "Straight-leg trousers", "Made to your measurements"],
  },
  {
    slug: "the-executive",
    name: "The Executive",
    category: "shirts",
    featured: true,
    images: [
      { src: "/images/p/the-executive-1.webp", alt: "The Executive" },
      { src: "/images/p/the-executive-2.webp", alt: "The Executive \u2014 view 2" },
      { src: "/images/p/the-executive-3.webp", alt: "The Executive \u2014 view 3" },
    ],
    description: "Crisp white shirt, cross-embellished black tie and high-waisted wide-leg trousers. Our take on boardroom tailoring.",
    details: ["Tailored white shirt", "Embellished black tie", "High-waisted wide-leg trousers", "Full look or individual pieces"],
  },
  {
    slug: "onyx-waffle-two-piece",
    name: "Onyx Waffle Two-Piece",
    category: "kaftan",
    images: [
      { src: "/images/p/onyx-waffle-two-piece-1.webp", alt: "Onyx Waffle Two-Piece" },
      { src: "/images/p/onyx-waffle-two-piece-2.webp", alt: "Onyx Waffle Two-Piece \u2014 view 2" },
    ],
    description: "Black waffle-texture senator set with a relaxed top and wide-leg trousers. Texture does the talking.",
    details: ["Waffle-texture fabric", "Relaxed top", "Wide-leg trousers", "Made to your measurements"],
  },
  {
    slug: "cocoa-waffle-two-piece",
    name: "Cocoa Waffle Two-Piece",
    category: "kaftan",
    images: [
      { src: "/images/p/cocoa-waffle-two-piece-1.webp", alt: "Cocoa Waffle Two-Piece" },
      { src: "/images/p/cocoa-waffle-two-piece-2.webp", alt: "Cocoa Waffle Two-Piece \u2014 view 2" },
    ],
    description: "The waffle set in rich cocoa brown \u2014 patch pocket, three-quarter sleeves and an easy straight leg.",
    details: ["Waffle-texture fabric", "Patch pocket", "Three-quarter sleeves", "Made to your measurements"],
  },
  {
    slug: "ivory-studded-senator",
    name: "Ivory Studded Senator",
    category: "senator",
    images: [
      { src: "/images/p/ivory-studded-senator-1.webp", alt: "Ivory Studded Senator" },
      { src: "/images/p/ivory-studded-senator-2.webp", alt: "Ivory Studded Senator \u2014 view 2" },
    ],
    description: "White senator set with a black studded chest panel and trimmed pocket. A clean piece with an edge.",
    details: ["Studded chest panel", "Contrast pocket trim", "Two-piece set", "Made to your measurements"],
  },
  {
    slug: "ivory-long-kaftan",
    name: "Ivory Long Kaftan",
    category: "kaftan",
    images: [
      { src: "/images/p/ivory-long-kaftan-1.webp", alt: "Ivory Long Kaftan" },
      { src: "/images/p/ivory-long-kaftan-2.webp", alt: "Ivory Long Kaftan \u2014 view 2" },
    ],
    description: "Floor-skimming white kaftan with striped trim at the neckline and pocket. Jumat-ready, wedding-ready.",
    details: ["Full-length cut", "Striped trim detail", "Matching trousers", "Made to your measurements"],
  },
  {
    slug: "midnight-long-kaftan",
    name: "Midnight Long Kaftan",
    category: "kaftan",
    images: [
      { src: "/images/p/midnight-long-kaftan-1.webp", alt: "Midnight Long Kaftan" },
      { src: "/images/p/midnight-long-kaftan-2.webp", alt: "Midnight Long Kaftan \u2014 view 2" },
    ],
    description: "The long kaftan in black, with contrast-stitched neckline and pocket. Effortless and serious.",
    details: ["Full-length cut", "Contrast stitching", "Matching trousers", "Made to your measurements"],
  },
  {
    slug: "crimson-motif-senator",
    name: "Crimson Motif Senator",
    category: "senator",
    images: [
      { src: "/images/p/crimson-motif-senator-1.webp", alt: "Crimson Motif Senator" },
      { src: "/images/p/crimson-motif-senator-2.webp", alt: "Crimson Motif Senator \u2014 view 2" },
    ],
    description: "Wine senator with a single bold black flock motif on the pocket. Minimal with one loud detail.",
    details: ["Flock motif pocket", "Concealed placket", "Rich wine colour", "Made to your measurements"],
  },
  {
    slug: "rose-pocket-senator",
    name: "Rose Pocket Senator",
    category: "senator",
    images: [
      { src: "/images/p/rose-pocket-senator-1.webp", alt: "Rose Pocket Senator" },
    ],
    description: "Sky-blue senator with an embroidered red rose framed on the pocket.",
    details: ["Embroidered rose motif", "Framed pocket", "Soft sky-blue fabric", "Made to your measurements"],
  },
  {
    slug: "lime-leaf-yoke-set",
    name: "Lime Leaf-Yoke Set",
    category: "senator",
    images: [
      { src: "/images/p/lime-leaf-yoke-set-1.webp", alt: "Lime Leaf-Yoke Set" },
      { src: "/images/p/lime-leaf-yoke-set-2.webp", alt: "Lime Leaf-Yoke Set \u2014 view 2" },
    ],
    description: "Lime-green two-piece with a leaf-print yoke across the shoulders and sleeves. Made for the sun.",
    details: ["Leaf-print yoke", "Two-piece set", "Relaxed fit", "Made to your measurements"],
  },
  {
    slug: "swirl-camp-shirt",
    name: "Swirl Camp Shirt",
    category: "shirts",
    featured: true,
    images: [
      { src: "/images/p/swirl-camp-shirt-1.webp", alt: "Swirl Camp Shirt" },
      { src: "/images/p/swirl-camp-shirt-2.webp", alt: "Swirl Camp Shirt \u2014 view 2" },
      { src: "/images/p/swirl-camp-shirt-3.webp", alt: "Swirl Camp Shirt \u2014 view 3" },
    ],
    description: "Black camp-collar shirt with white swirl embroidery down the front, shown with our orange drawstring trousers.",
    details: ["Camp collar", "Swirl embroidery", "Pairs with orange trousers", "Made to your measurements"],
  },
  {
    slug: "gold-mandala-shirt",
    name: "Gold Mandala Shirt",
    category: "shirts",
    images: [
      { src: "/images/p/gold-mandala-shirt-1.webp", alt: "Gold Mandala Shirt" },
      { src: "/images/p/gold-mandala-shirt-2.webp", alt: "Gold Mandala Shirt \u2014 view 2" },
    ],
    description: "Long-sleeve black shirt with a gold rhinestone mandala across the chest. Night-out ready.",
    details: ["Rhinestone mandala", "Long sleeves", "Slim tailored fit", "Made to your measurements"],
  },
  {
    slug: "palm-print-shirt",
    name: "Palm Print Shirt",
    category: "shirts",
    images: [
      { src: "/images/p/palm-print-shirt-1.webp", alt: "Palm Print Shirt" },
    ],
    description: "Short-sleeve lime palm-print shirt. Holiday energy, Sagamu tailoring.",
    details: ["Tropical palm print", "Short sleeves", "Relaxed fit", "Made to your measurements"],
  },
  {
    slug: "orbit-shirt",
    name: "Orbit Shirt",
    category: "shirts",
    images: [
      { src: "/images/p/orbit-shirt-1.webp", alt: "Orbit Shirt" },
    ],
    description: "Bold circles in black, maroon and mustard on a short-sleeve shirt.",
    details: ["Statement circle print", "Short sleeves", "Relaxed fit", "Made to your measurements"],
  },
  {
    slug: "bloom-shirt",
    name: "Bloom Shirt",
    category: "shirts",
    images: [
      { src: "/images/p/bloom-shirt-1.webp", alt: "Bloom Shirt" },
    ],
    description: "Mustard and black floral-silhouette short-sleeve shirt.",
    details: ["Floral silhouette print", "Short sleeves", "Relaxed fit", "Made to your measurements"],
  },
  {
    slug: "tropic-floral-shirt",
    name: "Tropic Floral Shirt",
    category: "shirts",
    images: [
      { src: "/images/p/tropic-floral-shirt-1.webp", alt: "Tropic Floral Shirt" },
    ],
    description: "White, teal and orange floral short-sleeve shirt.",
    details: ["Tropical floral print", "Short sleeves", "Relaxed fit", "Made to your measurements"],
  },
  {
    slug: "ripple-shirt",
    name: "Ripple Shirt",
    category: "shirts",
    images: [
      { src: "/images/p/ripple-shirt-1.webp", alt: "Ripple Shirt" },
    ],
    description: "Black short-sleeve shirt with a white water-ripple print.",
    details: ["Ripple print", "Short sleeves", "Relaxed fit", "Made to your measurements"],
  },
  {
    slug: "starfield-shirt",
    name: "Starfield Shirt",
    category: "shirts",
    images: [
      { src: "/images/p/starfield-shirt-1.webp", alt: "Starfield Shirt" },
    ],
    description: "Royal-blue shirt scattered with white dots.",
    details: ["Dot print", "Short sleeves", "Relaxed fit", "Made to your measurements"],
  },
  {
    slug: "baroque-shirt",
    name: "Baroque Shirt",
    category: "shirts",
    images: [
      { src: "/images/p/baroque-shirt-1.webp", alt: "Baroque Shirt" },
    ],
    description: "Gold baroque-scroll print short-sleeve shirt.",
    details: ["Baroque scroll print", "Short sleeves", "Relaxed fit", "Made to your measurements"],
  },
];
