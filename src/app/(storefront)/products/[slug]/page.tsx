import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, Home, ChevronRight, ShieldCheck, Zap, Truck } from "lucide-react";
import ProductActions from "@/components/product/ProductActions";

import productsData from "@/data/products.json";
import { Product } from "@/types";

export async function generateStaticParams() {
  return productsData.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const resolvedParams = await params;
  
  const product: Product | undefined = (productsData as Product[]).find(
    (p) => p.slug === resolvedParams.slug
  );

  if (!product) {
    notFound();
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-orange-50/60 via-white to-orange-50/30 pt-20 pb-16 md:py-24">
      
      {/* Light Ambient Glows (Pendaran Cahaya Terang) */}
      <div className="absolute top-[-5%] left-[-5%] w-[25rem] h-[25rem] md:w-[35rem] md:h-[35rem] bg-vibrant-orange/15 rounded-full filter blur-[100px] md:blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-5%] w-[30rem] h-[30rem] md:w-[40rem] md:h-[40rem] bg-navy/5 rounded-full filter blur-[100px] md:blur-[140px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigasi Breadcrumb (1 Card Bersambung / Unified Pill Container) */}
        <div className="mb-6 md:mb-8 overflow-x-auto hide-scrollbar px-1">
          <nav className="inline-flex items-center gap-2.5 sm:gap-3 px-5 py-3 rounded-full bg-white/90 backdrop-blur-xl border border-white/90 shadow-[0_8px_25px_rgba(1,29,88,0.05)] text-xs md:text-sm font-semibold text-navy/70 whitespace-nowrap">
            <Link 
              href="/" 
              className="flex items-center gap-1.5 hover:text-vibrant-orange transition-colors shrink-0"
            >
              <Home className="w-4 h-4 text-navy/60" />
              <span>Beranda</span>
            </Link>
            
            <ChevronRight className="w-4 h-4 text-navy/30 shrink-0" />
            
            <Link 
              href="/products" 
              className="hover:text-vibrant-orange transition-colors shrink-0"
            >
              Produk
            </Link>
            
            <ChevronRight className="w-4 h-4 text-navy/30 shrink-0" />
            
            <span className="text-vibrant-orange font-bold truncate max-w-[150px] sm:max-w-[220px] md:max-w-sm shrink-0">
              {product.name}
            </span>
          </nav>
        </div>

        {/* Glassmorphism Main Container */}
        <div className="bg-white/75 backdrop-blur-2xl rounded-[1.5rem] sm:rounded-[2rem] md:rounded-[2.5rem] border border-white/90 p-4 sm:p-6 md:p-10 shadow-[0_15px_40px_-10px_rgba(1,29,88,0.06)] md:shadow-[0_20px_50px_-12px_rgba(1,29,88,0.08)] relative overflow-hidden">
          
          {/* Top Edge Neon Glow */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-vibrant-orange/70 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-14 items-start">
            
            {/* Kiri: Frame Gambar 3D & Depth Effect */}
            <div className="relative aspect-square w-full rounded-2xl md:rounded-[2rem] overflow-hidden bg-gradient-to-br from-slate-100/90 via-white to-navy/5 border border-white/90 shadow-[inset_0_2px_10px_rgba(1,29,88,0.06),0_10px_25px_-10px_rgba(1,29,88,0.08)] md:shadow-[inset_0_2px_12px_rgba(1,29,88,0.08),0_15px_30px_-10px_rgba(1,29,88,0.1)] group">
              <Image 
                src={product.images[0]} 
                alt={product.name} 
                fill 
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out lg:group-hover:scale-105"
              />
              
              {/* Overlay Refleksi Kaca */}
              <div className="absolute inset-0 bg-gradient-to-tr from-navy/10 via-transparent to-white/60 pointer-events-none opacity-60 md:opacity-100" />
              
              {/* Badges Overlay */}
              <div className="absolute top-3 left-3 md:top-4 md:left-4 flex flex-col gap-1.5 md:gap-2 z-10">
                {product.isBestSeller && (
                  <span className="bg-white/90 backdrop-blur-md text-vibrant-orange text-[10px] md:text-xs font-black px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-white/90 shadow-md tracking-wider uppercase flex items-center gap-1.5 w-fit">
                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-vibrant-orange animate-pulse" />
                    Top Tier
                  </span>
                )}
                {product.categorySlug && (
                  <span className="bg-navy/80 backdrop-blur-md text-white text-[9px] md:text-[11px] font-bold px-2.5 py-0.5 md:px-3.5 md:py-1 rounded-full border border-white/20 shadow-md uppercase tracking-wider w-fit">
                    {product.categorySlug}
                  </span>
                )}
              </div>
            </div>

            {/* Kanan: Information Matrix */}
            <div className="flex flex-col h-full text-navy mt-2 md:mt-0">
              
              {/* Judul Produk */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-navy tracking-tight mb-3 md:mb-4 leading-tight">
                {product.name}
              </h1>
              
              {/* Rating & Stock Status */}
              <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-4 md:mb-6">
                <div className="flex items-center gap-1 md:gap-1.5 bg-vibrant-orange/10 backdrop-blur-md border border-vibrant-orange/20 px-2.5 py-1 md:px-3 md:py-1 rounded-full">
                  <Star className="w-3 h-3 md:w-4 md:h-4 fill-vibrant-orange text-vibrant-orange" />
                  <span className="text-xs md:text-sm font-extrabold text-navy">{product.rating}</span>
                  {product.reviewCount && (
                    <span className="text-[10px] md:text-xs text-navy/50 font-medium">({product.reviewCount} ulasan)</span>
                  )}
                </div>

                <div className="flex items-center gap-1 md:gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs lg:text-sm font-bold text-emerald-700">
                  <Zap className="w-3 h-3 md:w-4 md:h-4 text-emerald-600 fill-emerald-600/20" />
                  <span>Stok Tersedia: {product.stock}</span>
                </div>
              </div>

              {/* Box Harga 3D Glassmorphism */}
              <div className="mb-5 md:mb-6 p-4 md:p-6 rounded-xl md:rounded-2xl bg-gradient-to-br from-white/90 to-orange-50/50 border border-white/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_5px_15px_-5px_rgba(1,29,88,0.03)] md:shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_10px_25px_-5px_rgba(1,29,88,0.05)]">
                <span className="text-[9px] md:text-[10px] font-black text-navy/40 uppercase tracking-widest block mb-1">
                  Harga Spesial
                </span>
                {product.discountPrice ? (
                  <div className="flex flex-wrap items-baseline gap-2 md:gap-3">
                    <span className="text-2xl sm:text-3xl md:text-4xl font-black text-deep-orange tracking-tight">
                      Rp {product.discountPrice.toLocaleString("id-ID")}
                    </span>
                    <span className="text-sm md:text-base text-navy/40 line-through font-semibold">
                      Rp {product.price.toLocaleString("id-ID")}
                    </span>
                  </div>
                ) : (
                  <span className="text-2xl sm:text-3xl md:text-4xl font-black text-navy tracking-tight">
                    Rp {product.price.toLocaleString("id-ID")}
                  </span>
                )}
              </div>

              {/* Deskripsi Produk */}
              <p className="text-navy/70 mb-6 md:mb-8 leading-relaxed font-medium text-sm md:text-base">
                {product.description}
              </p>

              {/* Fitur Layanan / Guarantees */}
              <div className="grid grid-cols-2 gap-2 md:gap-3 mb-6 md:mb-8 p-3 md:p-4 rounded-lg md:rounded-xl bg-navy/5 border border-navy/5 text-[10px] sm:text-xs font-bold text-navy">
                <div className="flex items-center gap-1.5 md:gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 md:w-4 md:h-4 text-vibrant-orange shrink-0" />
                  <span className="leading-tight">Garansi Resmi</span>
                </div>
                <div className="flex items-center gap-1.5 md:gap-2">
                  <Truck className="w-3.5 h-3.5 md:w-4 md:h-4 text-vibrant-orange shrink-0" />
                  <span className="leading-tight">Pengiriman Cepat</span>
                </div>
              </div>

              {/* Product Actions Component */}
              <div className="mt-auto pt-2">
                <ProductActions product={product} />
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}