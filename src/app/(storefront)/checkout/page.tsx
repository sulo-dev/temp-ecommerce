"use client";

import { useCartStore } from "@/store/useCartStore";
import { 
  ArrowLeft, 
  CreditCard, 
  MapPin, 
  ShieldCheck, 
  Truck, 
  Wallet,
  CheckCircle2,
  Loader2
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const router = useRouter();
  
  const [isMounted, setIsMounted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("transfer");
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const subtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shippingCost = items.length > 0 ? 25000 : 0; 
  const total = subtotal + shippingCost;

  const handleCheckout = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccessModal(true);
    }, 1500);
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    if (clearCart) clearCart(); 
    router.push("/"); 
  };

  if (items.length === 0 && !showSuccessModal) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white/80 backdrop-blur-xl p-10 rounded-3xl border border-white/90 shadow-[0_20px_40px_rgba(1,29,88,0.05)] text-center max-w-md w-full">
          <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Truck size={32} className="text-vibrant-orange" />
          </div>
          <h2 className="text-2xl font-black text-navy mb-3">Checkout Kosong</h2>
          <p className="text-navy/60 mb-8 font-medium">
            Anda belum memilih produk apapun untuk di-checkout. Silakan pilih produk terlebih dahulu.
          </p>
          <Link 
            href="/"
            className="inline-flex w-full items-center justify-center bg-gradient-to-r from-vibrant-orange to-deep-orange text-white py-3.5 rounded-xl font-bold tracking-wide shadow-[0_10px_20px_-5px_rgba(255,107,0,0.3)] hover:-translate-y-0.5 transition-all"
          >
            Kembali Belanja
          </Link>
        </div>
      </div>
    );
  }

  // Common input styling
  const inputStyle = "w-full bg-white border border-navy/10 rounded-xl px-4 py-3 text-navy placeholder:text-navy/30 focus:outline-none focus:ring-2 focus:ring-vibrant-orange/50 focus:border-vibrant-orange transition-all shadow-sm";
  const labelStyle = "text-sm font-semibold text-navy/80 mb-1.5 block";

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-vibrant-orange/10 rounded-full blur-3xl -z-10 mix-blend-multiply"></div>
      <div className="absolute bottom-0 right-1/4 w-[30rem] h-[30rem] bg-navy/5 rounded-full blur-3xl -z-10 mix-blend-multiply"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-4">
          <button 
            onClick={() => router.back()}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-navy/60 hover:text-navy hover:bg-white shadow-sm border border-navy/5 transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-navy tracking-tight">Checkout</h1>
            <p className="text-navy/50 font-medium text-sm mt-1">Selesaikan pesanan Anda dengan aman.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* KOLOM KIRI: Form Informasi & Pembayaran */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            
            {/* Bagian 1: Data Pembeli & Pengiriman yang Diperlengkap */}
            <section className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white shadow-[0_10px_40px_rgba(1,29,88,0.03)] relative overflow-hidden">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-orange-50 text-vibrant-orange rounded-xl">
                  <MapPin size={20} />
                </div>
                <h2 className="text-lg font-bold text-navy">Informasi Pengiriman</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <label className={labelStyle}>Nama Lengkap</label>
                  <input type="text" placeholder="Contoh: Muhammad Reza" className={inputStyle} />
                </div>
                
                <div>
                  <label className={labelStyle}>Email</label>
                  <input type="email" placeholder="Alamat email aktif" className={inputStyle} />
                </div>
                
                <div>
                  <label className={labelStyle}>Nomor WhatsApp</label>
                  <input type="tel" placeholder="Contoh: 0812xxxxxx" className={inputStyle} />
                </div>

                <div>
                  <label className={labelStyle}>Provinsi</label>
                  <select className={`${inputStyle} appearance-none cursor-pointer text-navy/70`}>
                    <option value="">Pilih Provinsi</option>
                    <option value="sulsel">Sulawesi Selatan</option>
                    <option value="jabar">Jawa Barat</option>
                    <option value="jatim">Jawa Timur</option>
                    <option value="dkijakarta">DKI Jakarta</option>
                  </select>
                </div>

                <div>
                  <label className={labelStyle}>Kota / Kabupaten</label>
                  <input type="text" placeholder="Contoh: Makassar" className={inputStyle} />
                </div>

                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelStyle}>Kecamatan</label>
                    <input type="text" placeholder="Masukkan kecamatan" className={inputStyle} />
                  </div>
                  <div>
                    <label className={labelStyle}>Kode Pos</label>
                    <input type="text" placeholder="Contoh: 90222" className={inputStyle} />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className={labelStyle}>Alamat Lengkap</label>
                  <textarea 
                    rows={3} 
                    placeholder="Nama jalan, gedung, no. rumah, RT/RW. Serta patokan detail (Contoh: Pagar hitam depan masjid)" 
                    className={`${inputStyle} resize-none`}
                  ></textarea>
                </div>

                <div className="md:col-span-2">
                  <label className={labelStyle}>Catatan Pesanan <span className="text-navy/40 font-normal">(Opsional)</span></label>
                  <input type="text" placeholder="Contoh: Tolong titip di pos satpam jika tidak ada orang" className={inputStyle} />
                </div>
              </div>
            </section>

            {/* Bagian 2: Metode Pembayaran */}
            <section className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white shadow-[0_10px_40px_rgba(1,29,88,0.03)]">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-orange-50 text-vibrant-orange rounded-xl">
                  <Wallet size={20} />
                </div>
                <h2 className="text-lg font-bold text-navy">Metode Pembayaran</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className={`relative p-5 rounded-2xl border-2 flex items-start gap-4 cursor-pointer transition-all duration-300 ${
                  paymentMethod === "transfer" 
                    ? "border-vibrant-orange bg-vibrant-orange/5 shadow-[0_5px_15px_rgba(255,107,0,0.1)]" 
                    : "border-navy/5 bg-white hover:border-navy/20"
                }`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="transfer" 
                    checked={paymentMethod === "transfer"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mt-1 w-4 h-4 text-vibrant-orange border-navy/20 focus:ring-vibrant-orange"
                  />
                  <div>
                    <h3 className="font-bold text-navy mb-1">Transfer Bank (VA)</h3>
                    <p className="text-sm text-navy/50 font-medium">BCA, Mandiri, BNI, BRI</p>
                  </div>
                </label>

                <label className={`relative p-5 rounded-2xl border-2 flex items-start gap-4 cursor-pointer transition-all duration-300 ${
                  paymentMethod === "ewallet" 
                    ? "border-vibrant-orange bg-vibrant-orange/5 shadow-[0_5px_15px_rgba(255,107,0,0.1)]" 
                    : "border-navy/5 bg-white hover:border-navy/20"
                }`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="ewallet" 
                    checked={paymentMethod === "ewallet"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mt-1 w-4 h-4 text-vibrant-orange border-navy/20 focus:ring-vibrant-orange"
                  />
                  <div>
                    <h3 className="font-bold text-navy mb-1">E-Wallet / QRIS</h3>
                    <p className="text-sm text-navy/50 font-medium">GoPay, OVO, Dana</p>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* KOLOM KANAN: Ringkasan Pesanan (Sticky) */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white shadow-[0_15px_50px_rgba(1,29,88,0.06)] sticky top-28">
              <h2 className="text-lg font-bold text-navy mb-6">Ringkasan Pesanan</h2>
              
              <div className="space-y-5 mb-6 max-h-[360px] overflow-y-auto custom-scrollbar pr-2">
                {items.map((item) => (
                  <div key={item.cartItemId} className="flex gap-4 p-3 bg-white border border-navy/5 rounded-2xl shadow-sm">
                    <div className="relative w-20 h-20 bg-slate-100 rounded-xl overflow-hidden border border-navy/5 flex-shrink-0">
                      <Image 
                        src={item.image} 
                        alt={item.name} 
                        fill 
                        sizes="80px"
                        className="object-cover hover:scale-110 transition-transform duration-500" 
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <h4 className="font-bold text-navy text-sm line-clamp-2 leading-tight">{item.name}</h4>
                      <div className="flex justify-between items-center mt-2">
                        <p className="text-[11px] font-medium text-navy/50 bg-navy/5 px-2 py-1 rounded-md">
                          {item.selectedSize} • {item.selectedColor}
                        </p>
                        <p className="text-xs font-bold text-navy">x{item.quantity}</p>
                      </div>
                      <p className="font-black text-deep-orange text-sm mt-1">
                        Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 py-5 border-t border-b border-navy/10 mb-6 bg-slate-50/50 rounded-xl px-4 mt-2">
                <div className="flex justify-between text-navy/70 text-sm font-medium">
                  <span>Subtotal produk</span>
                  <span className="font-semibold text-navy">Rp {subtotal.toLocaleString("id-ID")}</span>
                </div>
                <div className="flex justify-between text-navy/70 text-sm font-medium">
                  <span>Ongkos kirim</span>
                  <span className="font-semibold text-navy">Rp {shippingCost.toLocaleString("id-ID")}</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-8 px-2">
                <span className="text-navy/70 font-medium">Total Pembayaran</span>
                <span className="text-2xl font-black text-deep-orange">Rp {total.toLocaleString("id-ID")}</span>
              </div>

              <button 
                onClick={handleCheckout}
                disabled={isProcessing}
                className={`w-full text-white py-4 rounded-xl font-bold text-base tracking-wide flex items-center justify-center gap-2 shadow-[0_10px_20px_-5px_rgba(255,107,0,0.3)] transition-all duration-300 ${
                  isProcessing 
                    ? "bg-navy cursor-not-allowed opacity-90" 
                    : "bg-gradient-to-r from-vibrant-orange to-deep-orange hover:shadow-[0_15px_25px_-5px_rgba(255,107,0,0.4)] hover:-translate-y-0.5"
                }`}
              >
                {isProcessing ? (
                  <>
                    <Loader2 size={20} className="animate-spin" /> Memproses...
                  </>
                ) : (
                  "Buat Pesanan Sekarang"
                )}
              </button>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-navy/50 font-medium">
                <ShieldCheck size={16} className="text-green-500" />
                Transaksi 100% Aman & Terenkripsi
              </div>
            </div>
          </div>
          
        </div>
      </div>

      {showSuccessModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-navy/40 backdrop-blur-sm animate-fade-in"
            onClick={handleSuccessClose}
          ></div>
          
          <div className="relative w-full max-w-sm bg-white rounded-3xl p-8 shadow-[0_20px_60px_rgba(1,29,88,0.2)] text-center transform transition-all animate-scale-in">
            <div className="mx-auto w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 relative">
              <div className="absolute inset-0 bg-green-400/20 rounded-full animate-ping"></div>
              <CheckCircle2 size={40} className="text-green-500 relative z-10" />
            </div>
            
            <h3 className="text-2xl font-black text-navy mb-2 tracking-tight">Pesanan Berhasil!</h3>
            <p className="text-navy/60 text-sm font-medium leading-relaxed mb-8">
              Terima kasih, pesanan Anda sedang kami proses. Bukti pembayaran dan detail pengiriman akan dikirimkan melalui email.
            </p>
            
            <button 
              onClick={handleSuccessClose}
              className="w-full bg-navy text-white py-3.5 rounded-xl font-bold tracking-wide hover:bg-vibrant-orange transition-colors duration-300"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      )}
    </div>
  );
}