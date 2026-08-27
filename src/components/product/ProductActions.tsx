"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Plus, Minus, ShoppingCart } from "lucide-react";
import { Product } from "@/types";
import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";

interface ProductActionsProps {
  product: Product;
}

export default function ProductActions({ product }: ProductActionsProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.variants.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState<string>(product.variants.colors[0]?.name || "");
  const [quantity, setQuantity] = useState<number>(1);

  const addItem = useCartStore((state) => state.addItem);
  const openCart = useUIStore((state) => state.openCart);

  const handleAddToCart = () => {
    // Membuat ID unik untuk keranjang berdasarkan produk dan variannya
    const cartItemId = `${product.id}-${selectedSize}-${selectedColor}`;
    
    addItem({
      cartItemId,
      productId: product.id,
      name: product.name,
      price: product.discountPrice || product.price,
      image: product.images[0],
      selectedSize,
      selectedColor,
      quantity,
    });

    // Munculkan notifikasi sukses
    toast.success("Berhasil ditambahkan ke keranjang!");
    
    // Buka laci keranjang
    openCart();
  };

  return (
    <div className="space-y-6 mt-6">
      {/* Pemilih Ukuran */}
      <div>
        <h3 className="text-sm font-semibold text-navy mb-3">Pilih Ukuran</h3>
        <div className="flex flex-wrap gap-3">
          {product.variants.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-4 py-2 border rounded-md text-sm font-medium transition-colors ${
                selectedSize === size 
                  ? "border-deep-orange bg-deep-orange/10 text-deep-orange" 
                  : "border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Pemilih Warna */}
      <div>
        <h3 className="text-sm font-semibold text-navy mb-3">Pilih Warna: <span className="font-normal text-gray-500">{selectedColor}</span></h3>
        <div className="flex flex-wrap gap-3">
          {product.variants.colors.map((color) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(color.name)}
              className={`w-10 h-10 rounded-full border-2 transition-all ${
                selectedColor === color.name ? "border-deep-orange scale-110" : "border-transparent shadow-sm"
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Kontrol Kuantitas & Tombol Tambah */}
      <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
        <div className="flex items-center border border-gray-200 rounded-md h-12">
          <button 
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-4 text-gray-500 hover:bg-gray-100 h-full rounded-l-md transition"
          >
            <Minus size={18} />
          </button>
          <span className="w-12 text-center font-semibold text-navy">{quantity}</span>
          <button 
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            className="px-4 text-gray-500 hover:bg-gray-100 h-full rounded-r-md transition"
          >
            <Plus size={18} />
          </button>
        </div>

        <button 
          onClick={handleAddToCart}
          className="flex-1 h-12 bg-navy hover:bg-navy/90 text-white rounded-md font-bold flex items-center justify-center gap-2 transition-colors"
        >
          <ShoppingCart size={20} />
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  );
}