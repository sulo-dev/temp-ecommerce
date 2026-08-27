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
      {/* Overlay Gelap Transparan Futuristik */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 transition-opacity animate-fade-in"
          onClick={closeCart}
        />
      )}

      {/* Drawer Panel - Cyber Glassmorphism */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-slate-950/90 backdrop-blur-3xl z-50 shadow-[-20px_0_50px_rgba(0,0,0,0.8)] border-l border-white/10 transform transition-transform duration-500 ease-out flex flex-col ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header Drawer */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-white/5">
          <h2 className="text-lg font-black text-white flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-500/20 to-fuchsia-500/20 border border-white/10 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              <ShoppingBag size={20} />
            </div>
            Katalog Muatan (<span className="text-cyan-400">{items.length}</span>)
          </h2>
          <button 
            onClick={closeCart} 
            className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full border border-white/5 transition-all duration-300"
          >
            <X size={18} />
          </button>
        </div>

        {/* Isi Keranjang / Matrix Items */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 custom-scrollbar">
          {items.length === 0 ? (
            /* Empty State 3D Glass */
            <div className="flex flex-col items-center justify-center h-full text-center space-y-5 px-4">
              <div className="relative p-6 rounded-3xl bg-white/5 border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.02)]">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-fuchsia-500/10 rounded-3xl filter blur-xl"></div>
                <ShoppingBag size={52} className="text-slate-500 relative z-10" />
              </div>
              <div className="space-y-1">
                <h3 className="text-white font-black text-xl">Sektor Kosong</h3>
                <p className="text-slate-400 text-sm max-w-[260px] leading-relaxed">
                  Belum ada aset data/produk yang dimasukkan ke dalam memori keranjang.
                </p>
              </div>
              <button 
                onClick={closeCart}
                className="mt-2 bg-gradient-to-r from-cyan-600 to-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold text-sm tracking-wider uppercase hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] hover:-translate-y-0.5 transition-all duration-300"
              >
                Eksplorasi Katalog
              </button>
            </div>
          ) : (
            /* List Item Card 3D */
            items.map((item) => (
              <div 
                key={item.cartItemId} 
                className="group relative flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.07] transition-all duration-300 shadow-lg"
              >
                {/* Gambar Produk */}
                <div className="relative w-20 h-20 bg-black/40 rounded-xl overflow-hidden flex-shrink-0 border border-white/5">
                  <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 80px, 100px" className="object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>

                {/* Deskripsi & Kontrol */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-white text-sm line-clamp-1 group-hover:text-cyan-300 transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Varian: <span className="text-slate-200">{item.selectedSize}, {item.selectedColor}</span>
                    </p>
                    <p className="font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 text-sm mt-1">
                      Rp {item.price.toLocaleString("id-ID")}
                    </p>
                  </div>
                  
                  {/* Kontrol Kuantitas & Tombol Hapus */}
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/5">
                    <div className="flex items-center bg-black/40 border border-white/10 rounded-lg overflow-hidden">
                      <button 
                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                        className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 transition"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-3 text-xs font-black text-white">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 transition"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeItem(item.cartItemId)}
                      className="text-red-400/80 hover:text-red-400 p-2 hover:bg-red-500/10 rounded-lg transition"
                      title="Hapus Aset"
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
          <div className="border-t border-white/10 p-6 bg-slate-900/60 backdrop-blur-xl">
            <div className="flex justify-between items-center mb-5">
              <span className="font-semibold text-slate-400 text-sm">Estimasi Subtotal</span>
              <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 text-xl">
                Rp {subtotal.toLocaleString("id-ID")}
              </span>
            </div>
            
            <Link 
              href="/checkout" 
              onClick={closeCart}
              className="w-full bg-gradient-to-r from-cyan-600 via-indigo-600 to-fuchsia-600 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:-translate-y-0.5 transition-all duration-300"
            >
              Inisialisasi Checkout <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </>
  );
}