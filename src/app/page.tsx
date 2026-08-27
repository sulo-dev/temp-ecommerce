import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";
import { Product, Category } from "@/types";

// Mengambil data mockup
import categoriesData from "@/data/categories.json";
import productsData from "@/data/products.json";

export default function Home() {
  const categories: Category[] = categoriesData;
  const featuredProducts: Product[] = productsData.filter((p) => p.isFeatured || p.isBestSeller);

  return (
    <div className="flex flex-col gap-12 pb-12">
      
      {/* 1. HERO SECTION */}
      <section className="bg-navy text-white">
        <div className="container mx-auto px-4 md:px-6 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <span className="inline-block px-3 py-1 bg-deep-orange/20 text-deep-orange font-semibold rounded-full text-sm">
              Koleksi Terbaru 2026
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Gaya Eksklusif, <br/>Kualitas <span className="text-vibrant-orange">Premium.</span>
            </h1>
            <p className="text-gray-300 max-w-md mx-auto md:mx-0">
              Temukan berbagai macam produk fashion dan aksesoris terbaik untuk melengkapi gayamu hari ini.
            </p>
            <div className="pt-4">
              <Link href="/products" className="inline-flex items-center justify-center gap-2 bg-deep-orange text-white px-8 py-3 rounded-full font-bold hover:bg-[#E04508] transition shadow-lg shadow-deep-orange/30">
                Mulai Belanja <ArrowRight size={20} />
              </Link>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
            {/* Menggunakan Unsplash sebagai placeholder Hero */}
            <Image 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80" 
              alt="Promo Banner" 
              fill 
              sizes="100vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* 2. KATEGORI UNGGULAN */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-navy">Kategori Pilihan</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link 
              href={`/products?cat=${cat.slug}`} 
              key={cat.id}
              className="group relative h-32 md:h-48 rounded-xl overflow-hidden bg-gray-100"
            >
              <Image 
                src={cat.image} 
                alt={cat.name} 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                <span className="text-white font-bold text-lg tracking-wide">{cat.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. PRODUK TERLARIS */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-navy">Produk Terlaris</h2>
          <Link href="/products" className="text-sm font-semibold text-deep-orange hover:underline flex items-center gap-1">
            Lihat Semua <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

    </div>
  );
}