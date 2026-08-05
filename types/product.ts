export type ProductCategory =
  | "camisetas"
  | "shorts"
  | "buzos"
  | "camperas";

export type ProductSpecs = {
  technology: string;
  shield: string;
  fifaPatch: boolean;
  fit: string;
  material: string;
};

export type Product = {
  id: number;
  slug: string;
  name: string;

  category: ProductCategory;

  team: string;
  league: string;
  brand: string;
  version: string;
  season: string;

  price: number | null;
  stock: number;
  sizes: string[];

  image: string;
  images: string[];

  description: string;
  specs: ProductSpecs;

  badge: string;
  featured: boolean;
  isNew: boolean;
  bestSeller: boolean;
  isActive: boolean;

  rating: number;
  reviews: number;
};