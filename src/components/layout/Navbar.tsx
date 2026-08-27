"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Search, Menu } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";

export default function Navbar() {
  const openCart = useUIStore((state) => state.openCart);
  const cartItems = useCartStore((state) => state.items);
  
  // Mencegah error Hydration di Next.js karena Local Storage
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Menghitung total barang di keranjang
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        
        {/* Kiri: Hamburger Menu (Mobile) & Logo */}
        <div className="flex items-center gap-4">
          <button className="md:hidden p-2 text-navy hover:bg-gray-100 rounded-md">
            <Menu size={24} />
          </button>
          <Link href="/" className="text-xl font-bold tracking-tight text-navy">
            SULO<span className="text-deep-orange">.dev</span>
          </Link>
        </div>

        {/* Tengah: Search Bar (Desktop & Tablet) */}
        <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
          <input
            type="text"
            placeholder="Cari produk..."
            className="w-full bg-gray-100 text-navy px-4 py-2 pl-10 rounded-full focus:outline-none focus:ring-2 focus:ring-vibrant-orange text-sm"
          />
          <Search size={18} className="absolute left-3 top-2.5 text-gray-500" />
        </div>

        {/* Kanan: Cart Icon */}
        <div className="flex items-center gap-2">
          <button className="md:hidden p-2 text-navy hover:bg-gray-100 rounded-md">
            <Search size={24} />
          </button>
          <button 
            onClick={openCart}
            className="relative p-2 text-navy hover:bg-gray-100 rounded-md transition-colors"
          >
            <ShoppingBag size={24} />
            {isMounted && totalItems > 0 && (
              <span className="absolute top-1 right-1 bg-deep-orange text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}