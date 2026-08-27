"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CheckCircle2, ArrowLeft, ShieldCheck } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  
  // State untuk mencegah error Hydration karena penggunaan Local Storage
  const [isMounted, setIsMounted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Mencegah render di server
  if (!isMounted) return null;

  // Jika keranjang kosong, arahkan kembali ke belanja
  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center text-center">
        <div className="bg-gray-100 p-6 rounded-full mb-6">
          <CheckCircle2 size={64} className="text-gray-300" />
        </div>
        <h1 className="text-2xl font-bold text-navy mb-2">Keranjang Belanja Kosong</h1>
        <p className="text-gray-500 mb-8 max-w-md">
          Kamu belum memilih produk apa pun. Silakan lihat-lihat koleksi kami terlebih dahulu.
        </p>
        <Link 
          href="/" 
          className="bg-navy text-white px-8 py-3 rounded-full font-bold hover:bg-navy/90 transition"
        >
          Kembali Berbelanja
        </Link>
      </div>
    );
  }

  // Kalkulasi Biaya
  const subtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);
  const ongkosKirim = 15000; // Flat rate ongkir
  const totalAkhir = subtotal + ongkosKirim;

  // Simulasi proses submit pesanan
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulasi jeda loading jaringan selama 1.5 detik
    setTimeout(() => {
      toast.success("Pesanan berhasil dibuat! Struk telah dikirim ke email Anda.");
      clearCart(); // Kosongkan keranjang setelah sukses
      router.push("/"); // Kembali ke halaman utama
    }, 1500);
  };

  return (
    <div className="relative min-h-screen bg-[#0a0f1c] text-slate-200 py-12">
      {/* Glowing Background */}
      <div className="fixed top-[20%] left-[10%] w-[30rem] h-[30rem] bg-indigo-600/10 rounded-full filter blur-[150px]"></div>
      
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <h1 className="text-3xl md:text-4xl font-black text-white mb-8">Otorisasi Pesanan</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Form Kiri */}
          <div className="flex-1">
            <div className="bg-slate-900/40 backdrop-blur-2xl p-8 rounded-[2rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <h2 className="text-xl font-bold text-cyan-400 mb-6 flex items-center gap-2">
                <ShieldCheck /> Data Transmisi
              </h2>
              
              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nama Klien</label>
                    <input type="text" required className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-xl text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Frekuensi Komunikasi (WA)</label>
                    <input type="tel" required className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-xl text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Koordinat Pengiriman</label>
                  <textarea required rows={3} className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-xl text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition"></textarea>
                </div>
              </form>
            </div>
          </div>

          {/* Ringkasan Kanan */}
          <div className="w-full lg:w-[400px]">
            <div className="bg-slate-900/60 backdrop-blur-3xl p-8 rounded-[2rem] border border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.1)] sticky top-24">
              <h2 className="text-lg font-bold text-white mb-6 border-b border-white/10 pb-4">Ringkasan Sistem</h2>
              
              <div className="border-t border-white/10 pt-4 space-y-3 mb-8">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal Aset</span>
                  <span className="text-white">Rp {subtotal.toLocaleString("id-ID")}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Biaya Transmisi (Ongkir)</span>
                  <span className="text-white">Rp {ongkosKirim.toLocaleString("id-ID")}</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-8">
                <span className="font-bold text-slate-300">Total Kredit</span>
                <span className="font-black text-3xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
                  Rp {totalAkhir.toLocaleString("id-ID")}
                </span>
              </div>

              <button 
                form="checkout-form"
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-cyan-600 to-indigo-600 text-white py-4 rounded-xl font-black hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] hover:-translate-y-1 transition-all duration-300 flex justify-center uppercase tracking-widest text-sm"
              >
                {isSubmitting ? "Memproses Data..." : "Eksekusi Pesanan"}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}