"use client";

import React, { Suspense } from "react"; // Tambahkan import Suspense
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Home, ChevronRight, Sparkles, SearchX, RotateCcw } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";
import productsData from "@/data/products.json";

// 1. Ubah nama fungsi asli Anda menjadi ProductsContent
function ProductsContent() {
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get("category");
  const searchQuery = searchParams.get("search")?.toLowerCase().trim() || "";

  const currentCategory = categorySlug 
    ? { name: categorySlug.replace("-", " "), slug: categorySlug } 
    : null;

  // Logika Filter Produk berdasarkan Kategori dan/atau Kata Kunci Pencarian
  const filteredProducts = productsData.filter((product) => {
    // Filter Kategori
    const matchesCategory = categorySlug 
      ? product.categorySlug === categorySlug 
      : true;

    // Filter Pencarian (mencocokkan nama atau deskripsi produk)
    const matchesSearch = searchQuery 
      ? product.name.toLowerCase().includes(searchQuery) || 
        product.description.toLowerCase().includes(searchQuery) ||
        (product.categorySlug && product.categorySlug.toLowerCase().includes(searchQuery))
      : true;

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-navy pt-24 pb-20">
      
      {/* Light Ambient Orbs (Futuristic 3D Glow) */}
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-orange-400/10 rounded-full filter blur-[100px] animate-pulse"></div>
      <div className="absolute top-[20%] right-[-5%] w-[35rem] h-[35rem] bg-blue-500/10 rounded-full filter blur-[120px] animate-pulse delay-1000"></div>
      <div className="absolute bottom-[-10%] left-[15%] w-[45rem] h-[45rem] bg-rose-400/10 rounded-full filter blur-[120px]"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        
        {/* 3D Glassmorphism Breadcrumb */}
        <div className="inline-flex items-center gap-2 text-sm mb-10 px-6 py-3 bg-white/70 backdrop-blur-xl rounded-full border border-white shadow-[0_8px_30px_rgba(1,29,88,0.04)] transition-all hover:shadow-[0_8px_30px_rgba(1,29,88,0.08)] overflow-x-auto max-w-full">
          <Link href="/" className="hover:text-vibrant-orange flex items-center gap-1.5 transition-colors font-semibold text-navy/50 shrink-0">
            <Home size={16} /> Beranda
          </Link>
          <ChevronRight size={14} className="text-navy/30 shrink-0" />
          <Link href="/products" className="hover:text-vibrant-orange transition-colors font-semibold text-navy/50 shrink-0">
            Produk
          </Link>
          
          {currentCategory && (
            <>
              <ChevronRight size={14} className="text-navy/30 shrink-0" />
              <span className="text-navy/70 font-semibold capitalize shrink-0">
                {currentCategory.name}
              </span>
            </>
          )}

          {searchQuery && (
            <>
              <ChevronRight size={14} className="text-navy/30 shrink-0" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vibrant-orange to-deep-orange font-bold truncate max-w-[200px] shrink-0">
                &quot;{searchQuery}&quot;
              </span>
            </>
          )}

          {!currentCategory && !searchQuery && (
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vibrant-orange to-deep-orange font-bold tracking-wide shrink-0">
              Semua Produk
            </span>
          )}
        </div>

        {/* Header Typography with 3D floating effect */}
        <div className="mb-14 relative">
          <div className="absolute -left-6 -top-6 text-vibrant-orange/10 animate-spin-slow pointer-events-none">
            <Sparkles size={100} />
          </div>
          
          <h1 className="relative text-3xl md:text-5xl font-black text-navy mb-5 tracking-tight capitalize drop-shadow-sm">
            {searchQuery ? (
              <>Hasil Pencarian: <span className="text-transparent bg-clip-text bg-gradient-to-r from-vibrant-orange to-deep-orange">&quot;{searchQuery}&quot;</span></>
            ) : currentCategory ? (
              <>Koleksi <span className="text-transparent bg-clip-text bg-gradient-to-r from-vibrant-orange to-deep-orange">{currentCategory.name}</span></>
            ) : (
              "Eksplorasi Produk"
            )}
          </h1>
          
          <div className="flex items-center gap-4">
            <span className="flex items-center justify-center bg-white border border-navy/5 text-navy font-black text-lg h-10 px-4 rounded-xl shadow-[0_4px_15px_rgba(1,29,88,0.05)]">
              {filteredProducts.length}
            </span>
            <p className="text-navy/60 font-medium text-base md:text-lg max-w-2xl">
              {searchQuery 
                ? `Menampilkan hasil yang cocok untuk pencarian "${searchQuery}".` 
                : "Produk premium pilihan ditemukan. Temukan gaya terbaik yang sesuai dengan persona Anda."}
            </p>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {filteredProducts.map((product, index) => (
              <div key={product.id} className="group perspective-1000">
                <div className="transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgba(1,29,88,0.08)] rounded-2xl md:rounded-3xl">
                  <ProductCard product={product} priority={index < 4  }/>
                </div>  
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="relative overflow-hidden flex flex-col items-center justify-center text-center py-32 px-4 bg-white/50 backdrop-blur-2xl rounded-[3rem] border border-white shadow-[0_20px_60px_rgba(1,29,88,0.03)]">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"></div>
            <div className="w-24 h-24 mb-6 bg-white rounded-full shadow-[0_10px_30px_rgba(1,29,88,0.08)] flex items-center justify-center text-vibrant-orange/50">
              <SearchX size={48} strokeWidth={1.5} />
            </div>
            <h2 className="text-3xl font-black text-navy mb-4 tracking-tight">
              {searchQuery ? "Produk Tidak Ditemukan" : "Koleksi Kosong"}
            </h2>
            <p className="text-navy/50 font-medium mb-8 max-w-md">
              {searchQuery 
                ? `Maaf, kami tidak dapat menemukan produk yang cocok dengan kata kunci "${searchQuery}". Coba gunakan kata kunci lain.` 
                : "Maaf, kami tidak dapat menemukan produk dalam kategori ini. Silakan kembali untuk melihat koleksi lainnya."}
            </p>
            <Link 
              href="/products" 
              className="group relative inline-flex items-center justify-center bg-navy text-white px-8 py-3.5 rounded-full font-bold transition-all duration-300 hover:bg-vibrant-orange hover:shadow-[0_10px_30px_rgba(255,107,0,0.3)] overflow-hidden gap-2"
            >
              <RotateCcw size={18} />
              <span className="relative z-10">Reset Pencarian / Lihat Semua</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

// 2. Buat komponen utama baru yang mengekspor Suspense
export default function ProductsPage() {
  return (
    <Suspense 
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <p className="text-navy font-bold animate-pulse text-xl">Memuat produk...</p>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}