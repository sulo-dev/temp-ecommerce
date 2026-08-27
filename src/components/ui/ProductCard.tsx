import Image from "next/image";
import Link from "next/link";
import { Star, ArrowUpRight } from "lucide-react";
import { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative rounded-[2rem] p-3 md:p-4 transition-all duration-500 hover:-translate-y-3 bg-white/30 backdrop-blur-2xl border border-white/80 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(120,119,198,0.25)] hover:border-purple-300/80 flex flex-col h-full overflow-hidden">
      
      {/* Glow Hover Layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 via-purple-400/10 to-pink-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[2rem]" />

      {/* Frame Gambar 3D dengan Aspect Ratio Presisi */}
      <Link href={`/products/${product.slug}`} className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden mb-4 bg-slate-900/5 shadow-inner block">
        <Image 
          src={product.images[0]} 
          alt={product.name} 
          fill 
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        
        {/* Badge Discount Glassmorphism */}
        {product.discountPrice && (
          <div className="absolute top-3 left-3 bg-red-500/80 backdrop-blur-md text-white text-[10px] md:text-xs font-black px-3 py-1 rounded-full shadow-lg border border-red-300/50 tracking-wider uppercase">
            Promo
          </div>
        )}
      </Link>

      <div className="flex flex-col flex-1 px-1 relative z-10">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-bold text-slate-900 text-sm md:text-base line-clamp-2 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center gap-1.5 mb-3 mt-auto">
          <div className="flex items-center gap-1 bg-amber-400/20 backdrop-blur-md border border-amber-300/50 px-2 py-0.5 rounded-full">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="text-[11px] font-bold text-slate-800">{product.rating}</span>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">({product.reviewCount} ulasan)</span>
        </div>

        <div className="flex items-end justify-between pt-2 border-t border-slate-200/40">
          <div>
            {product.discountPrice ? (
              <>
                <p className="text-base md:text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600">
                  Rp {product.discountPrice.toLocaleString("id-ID")}
                </p>
                <p className="text-[10px] md:text-xs text-slate-400 line-through">
                  Rp {product.price.toLocaleString("id-ID")}
                </p>
              </>
            ) : (
              <p className="text-base md:text-lg font-black text-slate-900">
                Rp {product.price.toLocaleString("id-ID")}
              </p>
            )}
          </div>
          
          {/* Tombol Akses Detail 3D */}
          <Link 
            href={`/products/${product.slug}`}
            className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-lg group-hover:bg-gradient-to-tr group-hover:from-blue-600 group-hover:to-purple-600 group-hover:shadow-[0_0_20px_rgba(124,58,237,0.5)] group-hover:rotate-12 transition-all duration-300"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}