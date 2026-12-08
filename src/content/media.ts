import type { Img } from "./products";

type Reel = { label: string; src: string; poster: string; kind: "video" | "image" };

export const media: {
  hero: Img[];
  story: Img;
  about: Img[];
  workshop: Img;
  reels: Reel[];
  lookbook: (Img & { w: number; h: number })[];
} = {
  hero: [{ src: "/images/hero-1.webp", alt: "Model in a white shirt, embellished tie and wide black trousers against a marble wall" }, { src: "/images/hero-2.webp", alt: "Model in the Emerald Bear Set in the Big Joe Stitches boutique" }, { src: "/images/hero-3.webp", alt: "Illuminated Big Joe Stitches logo with senator sets on mannequins" }],
  story: { src: "/images/story.webp", alt: "Big Joe Stitches logo above a wine senator in progress" },
  about: [{ src: "/images/about-1.webp", alt: "Big Joe with a tape measure in the workshop" }, { src: "/images/about-2.webp", alt: "Tailors at work in the Big Joe Stitches workshop" }, { src: "/images/about-3.webp", alt: "Wine senator in progress with a seamstress at the machine" }],
  workshop: { src: "/images/workshop.webp", alt: "Espresso senators laid out under the Big Joe Stitches logo" },
  reels: [
    { kind: "image", label: "The Executive", src: "/images/reel-1.webp", poster: "/images/reel-1.webp" },
    { kind: "video", label: "Ivory senator try-on", src: "/video/try-on.mp4", poster: "/video/try-on.webp" },
    { kind: "image", label: "Wine senator set", src: "/images/reel-3.webp", poster: "/images/reel-3.webp" },
  ],
  lookbook: [
    { src: "/images/look/look-1.webp", alt: "The Executive on marble stairs", w: 800, h: 1423 },
    { src: "/images/look/look-2.webp", alt: "Emerald Bear Set", w: 800, h: 1000 },
    { src: "/images/look/look-3.webp", alt: "Swirl Camp Shirt with orange trousers", w: 800, h: 1067 },
    { src: "/images/look/look-4.webp", alt: "Gold Mandala Shirt", w: 800, h: 1000 },
    { src: "/images/look/look-5.webp", alt: "Wine senator set", w: 800, h: 1422 },
    { src: "/images/look/look-6.webp", alt: "Cocoa Waffle Two-Piece", w: 800, h: 1067 },
    { src: "/images/look/look-7.webp", alt: "Ivory Studded Senator", w: 800, h: 1421 },
    { src: "/images/look/look-8.webp", alt: "Green bear-pocket senator", w: 800, h: 1000 },
    { src: "/images/look/look-9.webp", alt: "Lime Leaf-Yoke Set from the back", w: 800, h: 1067 },
    { src: "/images/look/look-10.webp", alt: "Patchwork bandana-print shirt", w: 800, h: 1000 },
    { src: "/images/look/look-11.webp", alt: "The Executive with a Big Joe Stitches bag", w: 800, h: 1423 },
    { src: "/images/look/look-12.webp", alt: "Onyx Waffle Two-Piece", w: 800, h: 1067 },
  ],
};
