export type Category =
  | "playeras"
  | "pants"
  | "shorts"
  | "hoodies"
  | "compresion";

export type Product = {
  id: string;
  category: Category;
  name: string;
  price: number;
  image: string;
};

export const PRODUCTS: Product[] = [
  // PLAYERAS — $300
  { id: "pl-01", category: "playeras", name: "Youngla — Gótico drip", price: 300, image: "/images/playera-youngla-gotico.jpeg" },
  { id: "pl-02", category: "playeras", name: "Gymshark — Keep Showing Up", price: 300, image: "/images/playera-gymshark-skull.jpeg" },
  { id: "pl-03", category: "playeras", name: 'Youngla — Skull Drip "YLA"', price: 300, image: "/images/playera-youngla-skull-drip.jpeg" },
  { id: "pl-04", category: "playeras", name: "Gymshark — Logo Mini", price: 300, image: "/images/playera-gymshark-logo.jpeg" },
  { id: "pl-05", category: "playeras", name: "Alas Rosas — Gothic Cross", price: 300, image: "/images/playera-alas-rosas.jpeg" },
  { id: "pl-06", category: "playeras", name: "Death Metal — Rojo", price: 300, image: "/images/playera-death-metal-rojo.jpeg" },
  { id: "pl-07", category: "playeras", name: "Alas Moradas — Gothic Cross", price: 300, image: "/images/playera-alas-moradas.jpeg" },
  { id: "pl-08", category: "playeras", name: "Cruz Verde — Calaveras", price: 300, image: "/images/playera-cruz-verde-calaveras.jpeg" },
  { id: "pl-09", category: "playeras", name: "Logo Gótico — Verde Neón", price: 300, image: "/images/playera-logo-gotico-verde.jpeg" },

  // PANTS — $400
  { id: "pn-01", category: "pants", name: "Youngla — Skeleton Praying", price: 400, image: "/images/pants-youngla-calavera-rezando.jpeg" },
  { id: "pn-02", category: "pants", name: "Pants — Espinas & Reaper", price: 400, image: "/images/pants-espinas-parca.jpeg" },
  { id: "pn-03", category: "pants", name: "YLA — Spartan Pants", price: 400, image: "/images/pants-yla-espartano.jpeg" },

  // SHORTS — $350
  { id: "sh-01", category: "shorts", name: "Gymshark — Lifting Shorts", price: 350, image: "/images/shorts-gymshark-lifting.jpeg" },
  { id: "sh-02", category: "shorts", name: "Young LA — Cursive Shorts", price: 350, image: "/images/shorts-youngla-cursive.jpeg" },

  // HOODIES — $500
  { id: "hd-01", category: "hoodies", name: "Hoodie — Joker (Heath Ledger)", price: 500, image: "/images/hoodie-joker.jpeg" },
  { id: "hd-02", category: "hoodies", name: "Youngla Zip-Up — Clown Masks", price: 500, image: "/images/hoodie-zipup-payasos.jpeg" },

  // COMPRESIÓN — $400
  { id: "co-01", category: "compresion", name: "Youngla Batman — Compression LS", price: 400, image: "/images/compresion-youngla-batman-frente.jpeg" },
];

export const CATEGORY_META: Record<Category, { label: string; priceFrom: number }> = {
  playeras:   { label: "Playeras",   priceFrom: 300 },
  pants:      { label: "Pants",      priceFrom: 400 },
  shorts:     { label: "Shorts",     priceFrom: 350 },
  hoodies:    { label: "Hoodies",    priceFrom: 500 },
  compresion: { label: "Compresión", priceFrom: 400 },
};

export const CATEGORY_ORDER: Category[] = [
  "playeras",
  "pants",
  "shorts",
  "hoodies",
  "compresion",
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(cat: Category): Product[] {
  return PRODUCTS.filter((p) => p.category === cat);
}
