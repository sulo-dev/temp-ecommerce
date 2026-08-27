"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Home, ChevronRight } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";
import productsData from "@/data/products.json";

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get("category");

  const currentCategory = categorySlug 
    ? { name: categorySlug.replace("-", " "), slug: categorySlug } 
    : null;

  const filteredProducts = categorySlug
    ? productsData.filter((p) => p.categorySlug === categorySlug)
    : productsData;

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-200">
      
      {/* Dark Cyber Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-indigo-600/20 rounded-full filter blur-[120px] animate-pulse"></div>
      <div className="absolute top-[20%] right-[-10%] w-[35rem] h-[35rem] bg-cyan-600/20 rounded-full filter blur-[100px] animate-pulse delay-1000"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-[45rem] h-[45rem] bg-fuchsia-600/20 rounded-full filter blur-[120px]"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 py-8">
        
        {/* Breadcrumb Holographic */}
        <div className="inline-flex items-center gap-2 text-sm mb-8 px-5 py-2.5 bg-white/5 backdrop-blur-xl rounded-full border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
          <Link href="/" className="hover:text-cyan-400 flex items-center gap-1 transition-colors font-medium text-slate-400">
            <Home size={16} /> Hub Utama
          </Link>
          <ChevronRight size={14} className="text-slate-600" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 font-bold tracking-wide capitalize">
            {currentCategory ? currentCategory.name : "Database Universal"}
          </span>
        </div>

        {/* Header Typography */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-300 to-slate-500 mb-4 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] tracking-tighter capitalize">
            {currentCategory ? `Sektor: ${currentCategory.name}` : "Katalog Neural"}
          </h1>
          <p className="text-cyan-100/60 font-medium text-lg max-w-2xl border-l-2 border-cyan-500/50 pl-4">
            {filteredProducts.length} aset terverifikasi di jaringan ini. Silakan inisialisasi pemindaian.
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="relative overflow-hidden text-center py-32 bg-slate-900/40 backdrop-blur-2xl rounded-[3rem] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <h2 className="text-3xl font-black text-white mb-4">Aset Tidak Ditemukan</h2>
            <Link href="/products" className="inline-flex items-center bg-gradient-to-r from-cyan-600 to-indigo-600 text-white px-8 py-3 rounded-2xl font-bold hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] transition-all">
              Reset Pemindaian
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}