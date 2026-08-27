export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductVariants {
  sizes: string[];
  colors: ProductColor[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  price: number;
  discountPrice: number | null;
  isFeatured: boolean;
  isBestSeller: boolean;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  variants: ProductVariants;
  stock: number;
}

export interface CartItem {
  cartItemId: string; // Kombinasi productId + size + color (unik)
  productId: string;
  name: string;
  price: number;
  image: string;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}