export const site = {
  name: "Big Joe Stitches",
  short: "BJS",
  tagline: "Tailored in Sagamu. Worn everywhere.",
  description:
    "Big Joe Stitches is a Sagamu-based fashion house cutting made-to-measure native wear, agbada, kaftans, senators and sharp formal pieces for men who want to be remembered.",
  url: "https://bigjoestitches.com",
  location: "Sagamu, Ogun State, Nigeria",
  phone: "+234 912 810 4561",
  phoneHref: "tel:+2349128104561",
  whatsapp: "2349128104561",
  instagram: "https://www.instagram.com/bigjoestitches01/",
  instagramHandle: "@bigjoestitches01",
  tiktok: "https://www.tiktok.com/@jozkid_williams",
  tiktokHandle: "@jozkid_williams",
  stats: [
    { value: "725K+", label: "Likes on TikTok" },
    { value: "18.8K", label: "Community" },
    { value: "100%", label: "Made to measure" },
  ],
};

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { label: "Shop", href: "/shop" },
  { label: "Lookbook", href: "/#lookbook" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const process = [
  { n: "01", title: "Consult", body: "Send a style, a fabric or just a feeling. We talk through the occasion, the cut and the finish." },
  { n: "02", title: "Measure", body: "Visit the studio in Sagamu or send your measurements. We guide you through every number." },
  { n: "03", title: "Cut & stitch", body: "Every piece is cut for your frame and finished by hand: clean seams, sharp lines, careful embroidery." },
  { n: "04", title: "Fit & deliver", body: "Final fitting, last adjustments, then delivery anywhere in Nigeria — or pickup from the studio." },
];

export const faqs = [
  {
    q: "How long does a custom piece take?",
    a: "Most orders are ready in 7–14 working days depending on the style and embroidery. Rush orders are possible — ask on WhatsApp.",
  },
  {
    q: "Can I order without coming to the studio?",
    a: "Yes. We send a simple measurement guide and you can share your numbers (or a well-fitting outfit's measurements) over WhatsApp.",
  },
  {
    q: "Do you supply fabric?",
    a: "We can source fabric for you or work with yours. Tell us the colour and feel you want and we'll send options.",
  },
  {
    q: "Do you deliver outside Sagamu?",
    a: "Yes — we deliver across Nigeria. Delivery cost depends on your location and is confirmed when you order.",
  },
];
