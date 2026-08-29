import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";
import { Product, Category } from "@/types";

// Mengambil data mockup
import categoriesData from "@/data/categories.json";
import productsData from "@/data/products.json";

export default function Home() {
  const categories: Category[] = categoriesData;
  const featuredProducts: Product[] = productsData.filter((p) => p.isFeatured || p.isBestSeller);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 pb-20">
      
      {/* Background Ambient Ornaments */}
      <div className="absolute top-[-10%] left-[-10%] w-[50rem] h-[50rem] bg-vibrant-orange/10 rounded-full filter blur-[120px] mix-blend-multiply pointer-events-none"></div>
      <div className="absolute top-[20%] right-[-10%] w-[40rem] h-[40rem] bg-navy/5 rounded-full filter blur-[100px] mix-blend-multiply pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[45rem] h-[45rem] bg-orange-100/60 rounded-full filter blur-[120px] mix-blend-multiply pointer-events-none"></div>

      <div className="relative z-10 flex flex-col gap-16 md:gap-24">
        
        {/* 1. HERO SECTION */}
        <section className="pt-28 md:pt-36 px-4 md:px-6 container mx-auto">
          <div className="bg-white/60 backdrop-blur-2xl rounded-[2.5rem] border border-white shadow-[0_20px_60px_rgba(1,29,88,0.03)] p-6 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
            
            <div className="flex-1 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 border border-vibrant-orange/20 text-vibrant-orange font-bold rounded-full text-sm shadow-sm">
                <Sparkles size={16} />
                <span>Koleksi Terbaru 2026</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-navy leading-[1.15] tracking-tight">
                Gaya Eksklusif, <br className="hidden md:block"/>Kualitas <span className="text-transparent bg-clip-text bg-gradient-to-r from-vibrant-orange to-deep-orange">Premium.</span>
              </h1>
              
              <p className="text-navy/60 max-w-lg mx-auto lg:mx-0 font-medium text-lg leading-relaxed">
                Tingkatkan rasa percaya diri Anda dengan pilihan fashion dan aksesoris terbaik yang dirancang khusus untuk melengkapi gayamu hari ini.
              </p>
              
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link 
                  href="/products" 
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-vibrant-orange to-deep-orange text-white px-8 py-4 rounded-xl font-bold tracking-wide shadow-[0_10px_20px_-5px_rgba(255,107,0,0.3)] hover:shadow-[0_15px_25px_-5px_rgba(255,107,0,0.4)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  Mulai Belanja <ArrowRight size={20} />
                </Link>
                <Link 
                  href="#categories" 
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-navy hover:bg-navy/5 transition-colors duration-300"
                >
                  Jelajahi Kategori
                </Link>
              </div>
            </div>

            <div className="flex-1 w-full max-w-lg relative aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(1,29,88,0.1)] border-4 border-white">
              <Image 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80" 
                alt="Promo Banner" 
                fill 
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
                priority
              />
            </div>
          </div>
        </section>

        {/* 2. KATEGORI UNGGULAN */}
        <section id="categories" className="container mx-auto px-4 md:px-6 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <h2 className="text-3xl font-black text-navy tracking-tight mb-2">Kategori Pilihan</h2>
              <p className="text-navy/50 font-medium">Temukan produk berdasarkan gaya favoritmu.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {categories.map((cat, index) => (
              <Link 
                href={`/products?category=${cat.slug}`} 
                key={cat.id}
                className="group relative h-40 md:h-56 rounded-2xl overflow-hidden bg-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <Image 
                  src={cat.image} 
                  alt={cat.name} 
                  fill 
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  priority={index === 0} 
                />
                {/* Gradient Overlay for better readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent group-hover:from-navy/90 transition-colors"></div>
                
                {/* Glassmorphism Badge */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="bg-white/20 backdrop-blur-md border border-white/30 px-4 py-2 rounded-xl">
                    <span className="text-white font-bold text-sm md:text-lg tracking-wide shadow-sm">{cat.name}</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. PRODUK TERLARIS */}
        <section className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp size={20} className="text-vibrant-orange" />
                <span className="text-vibrant-orange font-bold text-sm uppercase tracking-wider">Sedang Tren</span>
              </div>
              <h2 className="text-3xl font-black text-navy tracking-tight">Produk Terlaris</h2>
            </div>
            
            <Link 
              href="/products" 
              className="inline-flex items-center gap-1.5 text-sm font-bold text-navy bg-white border border-navy/10 px-5 py-2.5 rounded-xl hover:border-vibrant-orange hover:text-vibrant-orange transition-all shadow-sm hover:shadow-md"
            >
              Lihat Semua <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index === 0} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}