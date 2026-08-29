"use client";

import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartDrawer() {
  const { isCartOpen, closeCart } = useUIStore();
  const { items, updateQuantity, removeItem } = useCartStore();
  
  // Hydration fix
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  const subtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <>
      {/* Overlay: Diubah menjadi navy transparan untuk efek yang lebih elegan */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-navy/30 backdrop-blur-sm z-50 transition-opacity animate-fade-in"
          onClick={closeCart}
        />
      )}

      {/* Drawer Panel - Premium Light Glassmorphism */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white/85 backdrop-blur-2xl z-50 shadow-[-20px_0_50px_rgba(1,29,88,0.08)] border-l border-white/90 transform transition-transform duration-500 ease-out flex flex-col ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header Drawer */}
        <div className="flex items-center justify-between p-6 border-b border-navy/5 bg-white/50">
          <h2 className="text-lg font-black text-navy flex items-center gap-3">
            <div className="p-2 rounded-xl bg-vibrant-orange/10 border border-vibrant-orange/20 text-vibrant-orange shadow-sm">
              <ShoppingBag size={20} />
            </div>
            Keranjang Belanja <span className="text-vibrant-orange bg-vibrant-orange/10 px-2 py-0.5 rounded-md text-sm">{items.length}</span>
          </h2>
          <button 
            onClick={closeCart} 
            className="p-2 text-navy/40 hover:text-vibrant-orange bg-white hover:bg-orange-50 rounded-full border border-navy/5 shadow-sm transition-all duration-300"
          >
            <X size={18} />
          </button>
        </div>

        {/* Isi Keranjang */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 custom-scrollbar">
          {items.length === 0 ? (
            /* Empty State: Terang & Bersih */
            <div className="flex flex-col items-center justify-center h-full text-center space-y-5 px-4">
              <div className="relative p-6 rounded-3xl bg-white/80 border border-white/90 shadow-[0_10px_30px_rgba(1,29,88,0.05)]">
                <div className="absolute inset-0 bg-gradient-to-tr from-vibrant-orange/5 to-orange-50/50 rounded-3xl filter blur-xl"></div>
                <ShoppingBag size={52} className="text-navy/20 relative z-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-navy font-black text-xl tracking-tight">Keranjang Kosong</h3>
                <p className="text-navy/50 text-sm max-w-[260px] leading-relaxed font-medium">
                  Belum ada produk yang ditambahkan ke keranjang belanja Anda.
                </p>
              </div>
              <button 
                onClick={closeCart}
                className="mt-4 bg-gradient-to-r from-vibrant-orange to-deep-orange text-white px-8 py-3.5 rounded-2xl font-bold text-sm tracking-wide shadow-[0_10px_20px_-5px_rgba(255,107,0,0.3)] hover:shadow-[0_15px_25px_-5px_rgba(255,107,0,0.4)] hover:-translate-y-0.5 transition-all duration-300"
              >
                Mulai Belanja
              </button>
            </div>
          ) : (
            /* List Item Card: Light Glass Style */
            items.map((item) => (
              <div 
                key={item.cartItemId} 
                className="group relative flex gap-4 p-4 rounded-2xl bg-white/60 border border-white/90 hover:border-vibrant-orange/30 hover:bg-white shadow-[0_5px_15px_rgba(1,29,88,0.03)] transition-all duration-300"
              >
                {/* Gambar Produk */}
                <div className="relative w-20 h-20 bg-navy/5 rounded-xl overflow-hidden flex-shrink-0 border border-white/50">
                  <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 80px, 100px" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>

                {/* Deskripsi & Kontrol */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-navy text-sm line-clamp-1 group-hover:text-vibrant-orange transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-navy/50 mt-1 font-medium">
                      Varian: <span className="text-navy/80">{item.selectedSize}, {item.selectedColor}</span>
                    </p>
                    <p className="font-black text-deep-orange text-sm mt-1.5 tracking-tight">
                      Rp {item.price.toLocaleString("id-ID")}
                    </p>
                  </div>
                  
                  {/* Kontrol Kuantitas & Tombol Hapus */}
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-navy/5">
                    <div className="flex items-center bg-white border border-navy/10 rounded-lg overflow-hidden shadow-sm">
                      <button 
                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                        className="p-1.5 text-navy/40 hover:text-vibrant-orange hover:bg-orange-50 transition"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-3 text-xs font-black text-navy">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        className="p-1.5 text-navy/40 hover:text-vibrant-orange hover:bg-orange-50 transition"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeItem(item.cartItemId)}
                      className="text-red-400 hover:text-red-500 p-2 hover:bg-red-50 rounded-lg transition-colors"
                      title="Hapus Produk"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {items.length > 0 && (
          <div className="border-t border-navy/5 p-6 bg-white/90 backdrop-blur-xl">
            <div className="flex justify-between items-center mb-5">
              <span className="font-bold text-navy/60 text-sm">Estimasi Subtotal</span>
              <span className="font-black text-navy text-xl tracking-tight">
                Rp {subtotal.toLocaleString("id-ID")}
              </span>
            </div>
            
            <Link 
              href="/checkout" 
              onClick={closeCart}
              className="w-full bg-gradient-to-r from-vibrant-orange to-deep-orange text-white py-4 rounded-xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-[0_10px_20px_-5px_rgba(255,107,0,0.3)] hover:shadow-[0_15px_25px_-5px_rgba(255,107,0,0.4)] hover:-translate-y-0.5 transition-all duration-300"
            >
              Proses Checkout <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </>
  );
}