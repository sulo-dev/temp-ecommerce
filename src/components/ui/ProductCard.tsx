'use client'

import Image from 'next/image';
import Link from 'next/link';
import { Star, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { Product } from '@/types/index';

interface ProductCardProps {
  product: Product;
  priority?: boolean; // Opsional: untuk menentukan apakah gambar harus diprioritaskan
}

export default function ProductCard({ product, priority }: ProductCardProps) {
  return (
    <div className="relative group p-3 sm:p-4 rounded-[1.5rem] sm:rounded-[2.2rem] bg-gradient-to-b from-white/90 via-white/75 to-orange-50/40 backdrop-blur-2xl border border-white/90 shadow-[0_15px_30px_-10px_rgba(1,29,88,0.05)] sm:shadow-[0_20px_40px_-15px_rgba(1,29,88,0.07)] hover:shadow-[0_20px_50px_-10px_rgba(250,77,9,0.15)] sm:hover:shadow-[0_30px_60px_-12px_rgba(250,77,9,0.22)] hover:border-vibrant-orange/40 transition-all duration-500 ease-out sm:hover:-translate-y-2 flex flex-col h-full overflow-hidden">
      
      {/* 1. Ambient Glow Backlight & Garis Cahaya */}
      <div className="absolute -top-20 -right-20 w-32 h-32 sm:w-44 sm:h-44 bg-gradient-to-br from-vibrant-orange/20 via-deep-orange/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      <div className="absolute inset-x-0 -top-px h-[2px] bg-gradient-to-r from-transparent via-vibrant-orange to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />

      {/* 2. Interactive Area (Gambar & Informasi Utama) */}
      <Link href={`/products/${product.slug}`} className="flex flex-col flex-grow group/link relative z-10">
        
        {/* Container Gambar */}
        <div className="relative aspect-[4/5] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-gradient-to-br from-slate-100/80 to-navy/5 border border-white/80 shadow-[inset_0_2px_10px_rgba(1,29,88,0.06)]">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover transition-all duration-700 ease-out group-hover/link:scale-105"
            priority={priority}
          />
          
          {/* Overlay Refleksi Kaca Diagonal - Opacity disesuaikan untuk mobile */}
          <div className="absolute inset-0 bg-gradient-to-tr from-navy/10 via-transparent to-white/50 opacity-40 sm:opacity-80 sm:group-hover/link:opacity-40 transition-opacity pointer-events-none" />
          
          {/* Tag Kategori Melayang */}
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1 rounded-full bg-white/90 backdrop-blur-md border border-white/90 shadow-sm">
            <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-vibrant-orange animate-pulse" />
            <span className="text-[8px] sm:text-[10px] font-extrabold text-navy uppercase tracking-wider">
              {product.categorySlug}
            </span>
          </div>

          {/* Tombol Indikator - Disembunyikan di mobile karena tidak ada efek hover */}
          <div className="hidden sm:flex absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md border border-white/90 text-navy items-center justify-center opacity-0 group-hover/link:opacity-100 transform translate-y-2 group-hover/link:translate-y-0 transition-all duration-300 shadow-md">
            <ArrowUpRight className="w-4 h-4 text-vibrant-orange" />
          </div>
        </div>

        {/* Detail Produk */}
        <div className="mt-3 sm:mt-4 flex flex-col space-y-1 sm:space-y-1.5 flex-grow">
          {product.rating && (
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-vibrant-orange text-vibrant-orange" />
              <span className="text-[10px] sm:text-xs font-bold text-navy">{product.rating}</span>
              {product.reviewCount && (
                <span className="text-[9px] sm:text-[11px] font-medium text-navy/40">({product.reviewCount})</span>
              )}
            </div>
          )}

          <h3 className="text-sm sm:text-base font-extrabold text-navy tracking-tight line-clamp-2 transition-colors duration-300 group-hover/link:text-deep-orange">
            {product.name}
          </h3>
        </div>
      </Link>

      {/* 3. Footer Kartu */}
      <div className="pt-3 sm:pt-4 mt-auto border-t border-navy/5 flex items-end justify-between gap-1 sm:gap-2 relative z-10">
        <div className="flex flex-col min-w-0">
          <span className="text-[8px] sm:text-[9px] font-black text-navy/40 uppercase tracking-widest">Harga</span>
          <span className="text-sm sm:text-lg md:text-xl font-black text-navy tracking-tight truncate">
            Rp {product.price?.toLocaleString('id-ID') || product.price}
          </span>
        </div>

        {/* 3D Tactile Button - Teks disembunyikan di layar kecil */}
        <button
          onClick={(e) => {
            e.preventDefault();
            console.log('Tambah ke keranjang:', product.name);
          }}
          className="shrink-0 relative p-2 sm:px-3.5 sm:py-2.5 rounded-lg sm:rounded-xl font-extrabold text-xs text-white 
            bg-gradient-to-b from-vibrant-orange to-deep-orange 
            border border-white/30
            shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),0_3px_0_#C43D07,0_6px_10px_rgba(250,77,9,0.3)] 
            sm:shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),0_4px_0_#C43D07,0_10px_18px_rgba(250,77,9,0.35)] 
            hover:brightness-105
            active:shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_0px_0_#C43D07] 
            active:translate-y-[3px] sm:active:translate-y-[4px] 
            transition-all duration-150 flex items-center justify-center gap-1.5 z-20"
        >
          <ShoppingBag className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          <span className="hidden md:inline-block">+ Keranjang</span>
        </button>
      </div>

    </div>
  );
}