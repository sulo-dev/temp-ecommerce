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
    <div className="relative min-h-screen overflow-hidden bg-[#0a0f1c] py-8 md:py-12">
      
      {/* Neon Ambient Background */}
      <div className="absolute top-[-10%] left-[-5%] w-[40rem] h-[40rem] bg-cyan-600/10 rounded-full filter blur-[120px] animate-pulse"></div>
      <div className="absolute top-[30%] right-[-10%] w-[40rem] h-[40rem] bg-fuchsia-600/10 rounded-full filter blur-[150px]"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        
        {/* Glass Panel Container */}
        <div className="bg-slate-900/40 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 p-6 md:p-10 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative overflow-hidden">
          
          {/* Top Edge Glow */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            
            {/* Kiri: Frame Gambar 3D */}
            <div className="relative aspect-square w-full bg-black/40 rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl group">
              <Image 
                src={product.images[0]} 
                alt={product.name} 
                fill 
                priority
                className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
              />
              
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isBestSeller && (
                  <span className="bg-black/60 backdrop-blur-md text-cyan-400 text-xs font-black px-4 py-2 rounded-full border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.3)] tracking-widest uppercase">
                    Top Tier
                  </span>
                )}
              </div>
            </div>

            {/* Kanan: Info Matrix */}
            <div className="flex flex-col text-slate-300">
              <h1 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tighter drop-shadow-lg">
                {product.name}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span className="text-sm font-bold text-amber-400">{product.rating}</span>
                </div>
                <span className="text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Zap size={14} /> Sinkronisasi Stok: {product.stock}
                </span>
              </div>

              <div className="mb-6 p-5 rounded-2xl bg-white/5 border border-white/10 shadow-inner">
                {product.discountPrice ? (
                  <div className="flex flex-wrap items-end gap-3">
                    <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                      Rp {product.discountPrice.toLocaleString("id-ID")}
                    </span>
                    <span className="text-lg text-slate-500 line-through mb-1">
                      Rp {product.price.toLocaleString("id-ID")}
                    </span>
                  </div>
                ) : (
                  <span className="text-4xl font-black text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                    Rp {product.price.toLocaleString("id-ID")}
                  </span>
                )}
              </div>

              <p className="text-slate-400 mb-8 leading-relaxed font-medium">{product.description}</p>

              {/* Product Actions Component */}
              <div className="mt-auto">
                <ProductActions product={product} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}