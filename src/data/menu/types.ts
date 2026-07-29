// ============================================================
// Menu Data Types — Tales & Spirits
// ============================================================

export interface Branch {
  slug: string;
  name: string;
  city: string;
  tagline: string;
  image: string;
  description: string;
}

export interface Category {
  slug: string;
  name: string;
}

export type DishTag = 'bestseller' | 'signature' | 'chef-special';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVeg: boolean;
  tags?: DishTag[];
}

export interface BranchMenu {
  categories: Category[];
  items: MenuItem[];
}
