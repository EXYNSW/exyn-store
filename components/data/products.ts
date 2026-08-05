import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: 1,
    slug: "argentina-home-2024-sin-dorsal",
    name: "Argentina Home 2024 - Sin dorsal",

    category: "camisetas",

    team: "Argentina",
    league: "Selecciones",
    brand: "Adidas",
    version: "Jugador",
    season: "2024",

    price: 39999,
    stock: 8,
    sizes: ["S", "M", "L", "XL", "XXL"],

    image: "/images/hero-argentina.jpeg",
    images: ["/images/hero-argentina.jpeg"],

    description:
      "Camiseta Argentina Home 2024 versión jugador, confeccionada con tela liviana y respirable. Incluye escudo AFA termosellado, parche FIFA Campeón y terminaciones premium.",

    specs: {
      technology: "HEAT.RDY",
      shield: "Termosellado",
      fifaPatch: true,
      fit: "Slim Fit",
      material: "Poliéster premium",
    },

    badge: "Nuevo",
    featured: true,
    isNew: true,
    bestSeller: true,
    isActive: true,

    rating: 0,
    reviews: 0,
  },

  {
    id: 2,
    slug: "argentina-home-2024-con-dorsal",
    name: "Argentina Home 2024 - Con dorsal",

    category: "camisetas",

    team: "Argentina",
    league: "Selecciones",
    brand: "Adidas",
    version: "Jugador",
    season: "2024",

    price: 39999,
    stock: 8,
    sizes: ["S", "M", "L", "XL", "XXL"],

    image: "/images/hero-argentina.jpeg",
    images: ["/images/hero-argentina.jpeg"],

    description:
      "Camiseta Argentina Home 2024 versión jugador con dorsal. Confeccionada con tela liviana y respirable, escudo AFA termosellado, parche FIFA Campeón y terminaciones premium.",

    specs: {
      technology: "HEAT.RDY",
      shield: "Termosellado",
      fifaPatch: true,
      fit: "Slim Fit",
      material: "Poliéster premium",
    },

    badge: "Nuevo",
    featured: true,
    isNew: true,
    bestSeller: false,
    isActive: true,

    rating: 0,
    reviews: 0,
  },
];