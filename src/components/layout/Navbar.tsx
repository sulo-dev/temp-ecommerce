"use client";

import { useState, useEffect, useTransition, Suspense } from "react";
import Link from "next/link";
import Image from "next/image"; // 1. Pastikan Image di-import
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { ShoppingBag, Search, Menu, X, ChevronRight } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { useUIStore } from "@/store/useUIStore";
import { useDebouncedCallback } from "use-debounce"; // Gunakan useDebouncedCallback

function NavbarContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const openCart = useUIStore((state) => state.openCart);
  const cartItems = useCartStore((state) => state.items);
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [, startTransition] = useTransition();
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Sync input jika user klik tombol back di browser
  useEffect(() => {
    const currentQuery = searchParams.get("search") || "";
    if (currentQuery !== searchQuery) {
      setSearchQuery(currentQuery);
    }
  }, [searchParams]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  // 1. Buat fungsi routing yang di-debounce (jeda 500ms)
  const debouncedRouting = useDebouncedCallback((query: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (query.trim()) {
      params.set("search", query.trim());
    } else {
      params.delete("search");
    }

    const targetUrl = `/products${params.toString() ? `?${params.toString()}` : ""}`;

    startTransition(() => {
      // HANYA pindah ke /products jika ada query pencarian ATAU sedang di halaman products
      if (pathname !== "/products" && query.trim() !== "") {
        router.push(targetUrl);
      } else if (pathname === "/products") {
        router.replace(targetUrl, { scroll: false });
      }
    });
  }, 500);

  // 2. onChange cukup update state UI dan panggil fungsi debounce
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    debouncedRouting(query); 
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    if (searchQuery.trim() && pathname !== "/products") {
      router.push(`/products?search=${searchQuery.trim()}`);
    }
  };

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  // ... (Sisa kode return JSX ke bawah tidak ada yang perlu diubah)

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 bg-white/80 backdrop-blur-xl border-b border-white/50 shadow-[0_10px_30px_rgba(1,29,88,0.03)] transition-all duration-300">
        <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          
          <div className="flex items-center gap-3 md:gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2.5 text-navy/70 hover:text-vibrant-orange hover:bg-orange-50 rounded-xl transition-all duration-300"
            >
              <Menu size={24} />
            </button>
            
            <Link href="/" className="group flex items-center gap-2 md:gap-3">

              <div className="relative w-10 h-10 md:w-12 md:h-12">
                <Image 
                  src="/SuloDev.png" 
                  alt="Logo SULO.dev"
                  fill
                  sizes="48px"
                  className="object-cover" 
                />
              </div>
              <span className="text-xl md:text-2xl font-black tracking-tight text-navy">
                SULO<span className="text-transparent bg-clip-text bg-gradient-to-r from-vibrant-orange to-deep-orange group-hover:opacity-80 transition-opacity">.dev</span>
              </span>
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="hidden md:flex flex-1 max-w-xl mx-8 relative group">
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Cari produk impianmu..."
              className="w-full bg-slate-50/50 border border-navy/10 text-navy px-5 py-3 pl-12 rounded-full focus:outline-none focus:ring-4 focus:ring-vibrant-orange/10 focus:border-vibrant-orange/50 transition-all duration-300 placeholder:text-navy/30 shadow-inner font-medium text-sm"
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/40 group-focus-within:text-vibrant-orange transition-colors duration-300 pointer-events-none">
              <Search size={18} />
            </div>
          </form>

          <div className="flex items-center gap-1 md:gap-2">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2.5 text-navy/70 hover:text-vibrant-orange hover:bg-orange-50 rounded-xl transition-all duration-300"
            >
              <Search size={22} />
            </button>
            
            <button 
              onClick={openCart}
              className="relative p-2.5 text-navy/70 hover:text-vibrant-orange hover:bg-orange-50 rounded-xl transition-all duration-300 group"
            >
              <ShoppingBag size={24} className="group-hover:scale-110 transition-transform duration-300" />
              {isMounted && totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-vibrant-orange to-deep-orange text-white text-[10px] font-black h-5 w-5 flex items-center justify-center rounded-full shadow-md border-2 border-white">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU DRAWER */}
      <div className={`md:hidden fixed inset-0 z-50 transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
        <div className="absolute inset-0 bg-navy/40 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
        
        <div className={`absolute top-0 left-0 h-full w-[85%] max-w-sm bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="h-20 flex items-center justify-between px-4 border-b border-slate-100">
            <Link href="/" className="text-2xl font-black tracking-tight text-navy flex items-center gap-1" onClick={() => setIsMobileMenuOpen(false)}>
              SULO<span className="text-vibrant-orange">.dev</span>
            </Link>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-navy/50 hover:text-vibrant-orange hover:bg-orange-50 rounded-xl transition-all">
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-4 border-b border-slate-100">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Cari produk..."
                className="w-full bg-slate-50 border border-slate-200 text-navy px-4 py-3 pl-10 rounded-xl focus:outline-none focus:border-vibrant-orange text-sm font-medium"
              />
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/40 pointer-events-none">
                <Search size={18} />
              </div>
            </div>
          </form>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-between p-4 rounded-xl text-navy font-bold hover:bg-orange-50 hover:text-vibrant-orange transition-all">
              Beranda <ChevronRight size={18} className="opacity-50" />
            </Link>
            <Link href="/products" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-between p-4 rounded-xl text-navy font-bold hover:bg-orange-50 hover:text-vibrant-orange transition-all">
              Semua Produk <ChevronRight size={18} className="opacity-50" />
            </Link>

            <div className="pt-4 pb-2">
              <p className="px-4 text-xs font-bold text-navy/40 uppercase tracking-wider mb-2">Kategori</p>
              <Link href="/products?category=pakaian-pria" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-navy/80 font-medium hover:bg-slate-50 hover:text-vibrant-orange transition-all">Pakaian Pria</Link>
              <Link href="/products?category=pakaian-wanita" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-navy/80 font-medium hover:bg-slate-50 hover:text-vibrant-orange transition-all">Pakaian Wanita</Link>
              <Link href="/products?category=sepatu" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-navy/80 font-medium hover:bg-slate-50 hover:text-vibrant-orange transition-all">Sepatu</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// WAJIB: Bungkus dengan Suspense untuk Next.js App Router
export default function Navbar() {
  return (
    <Suspense fallback={<div className="h-20 bg-white border-b border-slate-100 fixed top-0 inset-x-0 z-40"></div>}>
      <NavbarContent />
    </Suspense>
  );
}