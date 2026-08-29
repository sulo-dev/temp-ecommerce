"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Plus, Minus, ShoppingBag } from "lucide-react";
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

    toast.success("Berhasil ditambahkan ke keranjang!");
    openCart();
  };

  return (
    <div className="space-y-5 md:space-y-6 mt-2 md:mt-6">
      
      {/* Pemilih Ukuran */}
      <div>
        <h3 className="text-[10px] md:text-xs font-black text-navy/60 mb-2 md:mb-3 uppercase tracking-widest">
          Pilih Ukuran
        </h3>
        <div className="flex flex-wrap gap-2 md:gap-3">
          {product.variants.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-4 py-2 md:px-5 md:py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all duration-200 ${
                selectedSize === size 
                  ? "bg-gradient-to-b from-vibrant-orange to-deep-orange text-white shadow-[0_4px_12px_rgba(250,77,9,0.3),inset_0_1px_1px_rgba(255,255,255,0.4)] border-transparent" 
                  : "bg-white/60 backdrop-blur-sm border border-white/80 text-navy/60 hover:bg-white hover:text-navy hover:shadow-[0_4px_12px_rgba(1,29,88,0.05)]"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Pemilih Warna */}
      <div>
        <h3 className="text-[10px] md:text-xs font-black text-navy/60 mb-2 md:mb-3 uppercase tracking-widest flex items-center gap-1.5">
          Warna: <span className="font-bold text-vibrant-orange capitalize">{selectedColor}</span>
        </h3>
        <div className="flex flex-wrap gap-3 md:gap-4 pt-1">
          {product.variants.colors.map((color) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(color.name)}
              className={`relative w-9 h-9 md:w-10 md:h-10 rounded-full transition-all duration-300 ${
                selectedColor === color.name 
                  ? "scale-110 shadow-[0_4px_12px_rgba(1,29,88,0.15)]" 
                  : "scale-100 shadow-[inset_0_2px_5px_rgba(0,0,0,0.1)] hover:scale-105"
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            >
              <span className={`absolute inset-0 rounded-full border-2 transition-all duration-300 ${
                selectedColor === color.name 
                  ? "border-vibrant-orange scale-125 opacity-100" 
                  : "border-transparent scale-100 opacity-0"
              }`} />
            </button>
          ))}
        </div>
      </div>

      {/* Kontrol Kuantitas & Tombol Tambah */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-5 md:pt-6 border-t border-navy/5">
        
        {/* Kuantitas (Glassmorphism Pill - Diperbesar agar seimbang dengan tombol utama) */}
        <div className="flex items-center justify-between sm:justify-start bg-white/70 backdrop-blur-md border border-white/90 rounded-2xl p-1.5 shadow-[inset_0_1px_3px_rgba(1,29,88,0.02),0_3px_8px_rgba(1,29,88,0.03)] h-18 sm:h-auto">
          <button 
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-14 h-15 sm:w-12 sm:h-12 md:w-14 md:h-16 flex items-center justify-center text-navy/50 hover:text-vibrant-orange hover:bg-white rounded-xl transition-all active:scale-95"
            aria-label="Kurangi jumlah"
          >
            <Minus size={22} strokeWidth={2.5} />
          </button>
          <span className="w-14 text-center font-black text-navy text-base md:text-lg">
            {quantity}
          </span>
          <button 
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            className="w-14 h-15 sm:w-12 sm:h-12 md:w-14 md:h-16 flex items-center justify-center text-navy/50 hover:text-vibrant-orange hover:bg-white rounded-xl transition-all active:scale-95"
            aria-label="Tambah jumlah"
          >
            <Plus size={22} strokeWidth={2.5} />
          </button>
        </div>

        {/* 3D Add to Cart Button (Fisik Tombol Diperbesar, Font Tetap Nyaman) */}
        <button 
          onClick={handleAddToCart}
          className="flex-1 relative h-18 md:h-[5rem] rounded-2xl md:rounded-3xl font-bold text-sm md:text-base text-white 
            bg-gradient-to-b from-vibrant-orange to-deep-orange 
            border border-white/35
            shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),0_6px_0_#C43D07,0_14px_30px_-5px_rgba(250,77,9,0.4)] 
            md:shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),0_7px_0_#C43D07,0_18px_35px_-5px_rgba(250,77,9,0.45)] 
            hover:brightness-105
            active:shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_0px_0_#C43D07,0_3px_6px_-2px_rgba(250,77,9,0.3)] 
            active:translate-y-[6px] md:active:translate-y-[7px] 
            transition-all duration-150 flex items-center justify-center gap-3 z-20 group w-full"
        >
          <ShoppingBag size={24} className="group-hover:animate-bounce" strokeWidth={2.5} />
          <span>Tambah ke Keranjang</span>
        </button>
      </div>
      
    </div>
  );
}