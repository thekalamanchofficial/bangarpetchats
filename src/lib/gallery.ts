export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  category: "signature" | "street" | "ambience";
  span?: "tall" | "wide" | "normal";
  credit: string;
  creditUrl?: string;
};

export const galleryImages: GalleryImage[] = [
  {
    src: "/gallery/bangarpet-pani-1.jpg",
    alt: "Bangarpet pani puri with clear spicy pani",
    caption: "Clear pani puri — the Bangarpet signature",
    category: "signature",
    span: "tall",
    credit: "One Teaspoon Of Life",
    creditUrl:
      "https://www.oneteaspoonoflife.com/2020/11/bangarpet-pani-puri-recipe.html",
  },
  {
    src: "/gallery/bangarpet-pani-2.jpg",
    alt: "Bangarpet style pani puri assembly",
    caption: "Stuffed puris with green peas & toppings",
    category: "signature",
    span: "normal",
    credit: "One Teaspoon Of Life",
    creditUrl:
      "https://www.oneteaspoonoflife.com/2020/11/bangarpet-pani-puri-recipe.html",
  },
  {
    src: "/gallery/bangarpet-pani-3.jpg",
    alt: "Preparing Bangarpet pani puri at home",
    caption: "The famous transparent pani",
    category: "signature",
    span: "wide",
    credit: "One Teaspoon Of Life",
    creditUrl:
      "https://www.oneteaspoonoflife.com/2020/11/bangarpet-pani-puri-recipe.html",
  },
  {
    src: "/gallery/street-pani-puri.jpg",
    alt: "Street vendor selling pani puri",
    caption: "Evening stall vibes",
    category: "street",
    span: "normal",
    credit: "Unsplash / Chaat",
  },
  {
    src: "/gallery/street-vendor-chaat.jpg",
    alt: "Street food vendor preparing chaat",
    caption: "Fresh chaat, made to order",
    category: "street",
    span: "tall",
    credit: "Unsplash",
  },
  {
    src: "/gallery/chaat-plate.jpg",
    alt: "Indian chaat served in a bowl",
    caption: "Chatpata classics on the plate",
    category: "street",
    span: "normal",
    credit: "Unsplash",
  },
  {
    src: "/gallery/indian-street-food.jpg",
    alt: "Fried snacks at an Indian street stall",
    caption: "Crunch, spice & sev",
    category: "street",
    span: "wide",
    credit: "Unsplash",
  },
  {
    src: "/gallery/chaat-spread.jpg",
    alt: "Table spread of Indian street food plates",
    caption: "Share plates with friends",
    category: "ambience",
    span: "tall",
    credit: "Unsplash",
  },
];

export const heroImage = galleryImages[0];
