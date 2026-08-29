"use client";

import { useState } from "react";
import { 
  User, Mail, Phone, MapPin, Save, ShieldCheck, AtSign, Calendar, 
  Lock, Smartphone, Laptop, LogOut, Camera, ShoppingBag, Package, 
  CreditCard, Truck, History, CheckCircle2, Clock 
} from "lucide-react";

export default function SettingsPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    username: "reza_mks",
    name: "Muhammad Reza",
    email: "reza@example.com",
    phone: "081234567890",
    gender: "Laki-laki",
    birthDate: "2004-06-15",
    address: "Jl. Perintis Kemerdekaan, Tamalanrea, Kec. Tamalanrea, Kota Makassar, Sulawesi Selatan 90245",
    paymentMethod: "BCA Virtual Account",
    shippingPref: "Reguler (2-3 Hari)",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("Pengaturan berhasil diperbarui!");
    }, 1000);
  };

  return (
    <div className="w-full 2xl:max-w-[1920px] mx-auto px-4 md:px-8 lg:px-12 xl:px-16 2xl:px-20 space-y-6 md:space-y-8 xl:space-y-10 2xl:space-y-12 pb-20 animate-in slide-in-from-bottom-4 duration-500">
      
      {/* Header Halaman */}
      <div className="border-b border-slate-200 pb-6 xl:pb-8 2xl:pb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl xl:text-4xl 2xl:text-5xl font-black text-navy tracking-tight">Pengaturan Akun</h1>
          <p className="text-slate-500 font-medium text-sm xl:text-base 2xl:text-lg mt-1 xl:mt-2 2xl:mt-3">
            Kelola data diri, preferensi pemesanan, dan keamanan akun Anda.
          </p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="w-full md:w-auto inline-flex items-center justify-center gap-2 xl:gap-3 bg-navy text-white px-8 py-3.5 xl:px-10 xl:py-4 2xl:px-12 2xl:py-4 rounded-xl xl:rounded-2xl text-sm xl:text-base 2xl:text-lg font-bold hover:bg-navy/90 transition-all shadow-lg hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {isSaving ? (
            <span className="w-5 h-5 xl:w-6 xl:h-6 border-2 xl:border-[3px] border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Save className="w-5 h-5 xl:w-6 xl:h-6" />
          )}
          {isSaving ? "Menyimpan..." : "Simpan Perubahan"}
        </button>
      </div>

      {/* Grid Utama (Membentang Penuh, Proporsi 8:4 pada desktop besar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 2xl:gap-12 items-start">
        
        {/* KOLOM KIRI (Form Utama & Preferensi Pemesanan) */}
        <div className="lg:col-span-8 2xl:col-span-8 space-y-6 lg:space-y-8 xl:space-y-10 2xl:space-y-12">
          
          {/* Card: Informasi Pribadi */}
          <div className="bg-white border border-slate-200 rounded-3xl xl:rounded-[2rem] 2xl:rounded-[2.5rem] p-6 lg:p-8 xl:p-10 2xl:p-12 shadow-sm">
            <h2 className="text-xl xl:text-2xl 2xl:text-3xl font-black text-navy mb-6 xl:mb-8 2xl:mb-10 pb-4 xl:pb-6 2xl:pb-8 border-b border-slate-100 flex items-center gap-2 2xl:gap-3">
              <User className="text-vibrant-orange xl:w-7 xl:h-7 2xl:w-9 2xl:h-9" /> Informasi Pribadi
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 xl:gap-8 2xl:gap-10">
              <div className="space-y-2 xl:space-y-3">
                <label className="text-sm xl:text-base 2xl:text-lg font-bold text-navy">Username</label>
                <div className="relative">
                  <input type="text" name="username" value={formData.username} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 text-navy px-4 py-3 xl:px-5 xl:py-4 2xl:px-6 2xl:py-5 pl-11 xl:pl-12 2xl:pl-14 rounded-xl xl:rounded-2xl text-sm xl:text-base 2xl:text-lg focus:outline-none focus:border-vibrant-orange focus:ring-2 focus:ring-vibrant-orange/20 transition-all font-medium" />
                  <AtSign className="absolute left-4 xl:left-5 top-1/2 -translate-y-1/2 text-slate-400 w-[18px] xl:w-5 2xl:w-6" />
                </div>
              </div>

              <div className="space-y-2 xl:space-y-3">
                <label className="text-sm xl:text-base 2xl:text-lg font-bold text-navy">Nama Lengkap</label>
                <div className="relative">
                  <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 text-navy px-4 py-3 xl:px-5 xl:py-4 2xl:px-6 2xl:py-5 pl-11 xl:pl-12 2xl:pl-14 rounded-xl xl:rounded-2xl text-sm xl:text-base 2xl:text-lg focus:outline-none focus:border-vibrant-orange focus:ring-2 focus:ring-vibrant-orange/20 transition-all font-medium" />
                  <User className="absolute left-4 xl:left-5 top-1/2 -translate-y-1/2 text-slate-400 w-[18px] xl:w-5 2xl:w-6" />
                </div>
              </div>

              <div className="space-y-2 xl:space-y-3">
                <label className="text-sm xl:text-base 2xl:text-lg font-bold text-navy">Alamat Email</label>
                <div className="relative">
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 text-navy px-4 py-3 xl:px-5 xl:py-4 2xl:px-6 2xl:py-5 pl-11 xl:pl-12 2xl:pl-14 rounded-xl xl:rounded-2xl text-sm xl:text-base 2xl:text-lg focus:outline-none focus:border-vibrant-orange focus:ring-2 focus:ring-vibrant-orange/20 transition-all font-medium" />
                  <Mail className="absolute left-4 xl:left-5 top-1/2 -translate-y-1/2 text-slate-400 w-[18px] xl:w-5 2xl:w-6" />
                </div>
              </div>

              <div className="space-y-2 xl:space-y-3">
                <label className="text-sm xl:text-base 2xl:text-lg font-bold text-navy">Nomor WhatsApp</label>
                <div className="relative">
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 text-navy px-4 py-3 xl:px-5 xl:py-4 2xl:px-6 2xl:py-5 pl-11 xl:pl-12 2xl:pl-14 rounded-xl xl:rounded-2xl text-sm xl:text-base 2xl:text-lg focus:outline-none focus:border-vibrant-orange focus:ring-2 focus:ring-vibrant-orange/20 transition-all font-medium" />
                  <Phone className="absolute left-4 xl:left-5 top-1/2 -translate-y-1/2 text-slate-400 w-[18px] xl:w-5 2xl:w-6" />
                </div>
              </div>
            </div>
          </div>

          {/* Card: Preferensi Pembayaran & Alamat */}
          <div className="bg-white border border-slate-200 rounded-3xl xl:rounded-[2rem] 2xl:rounded-[2.5rem] p-6 lg:p-8 xl:p-10 2xl:p-12 shadow-sm">
            <h2 className="text-xl xl:text-2xl 2xl:text-3xl font-black text-navy mb-6 xl:mb-8 2xl:mb-10 pb-4 xl:pb-6 2xl:pb-8 border-b border-slate-100 flex items-center gap-2 2xl:gap-3">
              <CreditCard className="text-vibrant-orange xl:w-7 xl:h-7 2xl:w-9 2xl:h-9" /> Preferensi Belanja
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 xl:gap-8 2xl:gap-10 mb-6 xl:mb-8 2xl:mb-10">
              <div className="space-y-2 xl:space-y-3">
                <label className="text-sm xl:text-base 2xl:text-lg font-bold text-navy">Metode Pembayaran Utama</label>
                <div className="relative">
                  <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 text-navy px-4 py-3 xl:px-5 xl:py-4 2xl:px-6 2xl:py-5 pl-11 xl:pl-12 2xl:pl-14 rounded-xl xl:rounded-2xl text-sm xl:text-base 2xl:text-lg focus:outline-none focus:border-vibrant-orange focus:ring-2 focus:ring-vibrant-orange/20 transition-all font-medium appearance-none">
                    <option value="BCA Virtual Account">BCA Virtual Account</option>
                    <option value="GoPay / QRIS">GoPay / QRIS</option>
                    <option value="COD (Bayar di Tempat)">COD (Bayar di Tempat)</option>
                  </select>
                  <CreditCard className="absolute left-4 xl:left-5 top-1/2 -translate-y-1/2 text-slate-400 w-[18px] xl:w-5 2xl:w-6" />
                </div>
              </div>

              <div className="space-y-2 xl:space-y-3">
                <label className="text-sm xl:text-base 2xl:text-lg font-bold text-navy">Durasi Pengiriman Default</label>
                <div className="relative">
                  <select name="shippingPref" value={formData.shippingPref} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 text-navy px-4 py-3 xl:px-5 xl:py-4 2xl:px-6 2xl:py-5 pl-11 xl:pl-12 2xl:pl-14 rounded-xl xl:rounded-2xl text-sm xl:text-base 2xl:text-lg focus:outline-none focus:border-vibrant-orange focus:ring-2 focus:ring-vibrant-orange/20 transition-all font-medium appearance-none">
                    <option value="Instan (Gojek/Grab)">Instan (Gojek/Grab)</option>
                    <option value="Reguler (2-3 Hari)">Reguler (2-3 Hari)</option>
                    <option value="Kargo (Lebih Murah)">Kargo (Lebih Murah)</option>
                  </select>
                  <Truck className="absolute left-4 xl:left-5 top-1/2 -translate-y-1/2 text-slate-400 w-[18px] xl:w-5 2xl:w-6" />
                </div>
              </div>
            </div>

            <div className="space-y-2 xl:space-y-3 pt-6 xl:pt-8 border-t border-slate-100">
              <label className="text-sm xl:text-base 2xl:text-lg font-bold text-navy flex items-center gap-2"><MapPin size={18} className="text-vibrant-orange" /> Alamat Pengiriman Utama</label>
              <textarea name="address" value={formData.address} onChange={handleChange} rows={3} className="w-full bg-slate-50 border border-slate-200 text-navy p-4 xl:p-5 2xl:p-6 rounded-xl xl:rounded-2xl text-sm xl:text-base 2xl:text-lg focus:outline-none focus:border-vibrant-orange focus:ring-2 focus:ring-vibrant-orange/20 transition-all font-medium resize-none leading-relaxed" />
            </div>
          </div>

          {/* Card: Riwayat Cepat Pemesanan */}
          <div className="bg-white border border-slate-200 rounded-3xl xl:rounded-[2rem] 2xl:rounded-[2.5rem] p-6 lg:p-8 xl:p-10 2xl:p-12 shadow-sm">
             <div className="flex items-center justify-between mb-6 xl:mb-8 2xl:mb-10 pb-4 xl:pb-6 2xl:pb-8 border-b border-slate-100">
                <h2 className="text-xl xl:text-2xl 2xl:text-3xl font-black text-navy flex items-center gap-2 2xl:gap-3">
                  <History className="text-vibrant-orange xl:w-7 xl:h-7 2xl:w-9 2xl:h-9" /> Aktivitas Terakhir
                </h2>
                <button className="text-sm xl:text-base 2xl:text-lg font-bold text-vibrant-orange hover:text-orange-600 transition-colors">Lihat Semua &rarr;</button>
             </div>
             
             <div className="space-y-4 xl:space-y-5 2xl:space-y-6">
                {/* Item 1 */}
                <div className="flex items-center justify-between p-4 xl:p-5 2xl:p-6 bg-slate-50 rounded-xl xl:rounded-2xl border border-slate-100 hover:border-slate-300 transition-all group">
                  <div className="flex items-center gap-4 xl:gap-5 2xl:gap-6">
                    <div className="w-12 h-12 xl:w-14 xl:h-14 2xl:w-16 2xl:h-16 bg-white rounded-lg xl:rounded-xl shadow-sm flex items-center justify-center text-slate-400 group-hover:text-vibrant-orange transition-colors">
                      <ShoppingBag className="w-6 h-6 xl:w-7 xl:h-7 2xl:w-8 2xl:h-8" />
                    </div>
                    <div>
                      <p className="font-bold text-navy text-sm xl:text-base 2xl:text-xl mb-1">Kopi Hitam Tubruk Kiloan</p>
                      <p className="text-xs xl:text-sm 2xl:text-base text-slate-500 font-medium">29 Agustus 2026 • 2 Item</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-navy text-sm xl:text-base 2xl:text-xl mb-1">Rp 85.000</p>
                    <span className="inline-flex items-center gap-1 xl:gap-1.5 text-[10px] xl:text-xs 2xl:text-sm font-bold bg-green-100 text-green-700 px-2 py-1 xl:px-3 xl:py-1.5 rounded-full">
                      <CheckCircle2 size={12} className="xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4" /> Selesai
                    </span>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-center justify-between p-4 xl:p-5 2xl:p-6 bg-slate-50 rounded-xl xl:rounded-2xl border border-slate-100 hover:border-slate-300 transition-all group">
                  <div className="flex items-center gap-4 xl:gap-5 2xl:gap-6">
                    <div className="w-12 h-12 xl:w-14 xl:h-14 2xl:w-16 2xl:h-16 bg-white rounded-lg xl:rounded-xl shadow-sm flex items-center justify-center text-slate-400 group-hover:text-vibrant-orange transition-colors">
                      <Package className="w-6 h-6 xl:w-7 xl:h-7 2xl:w-8 2xl:h-8" />
                    </div>
                    <div>
                      <p className="font-bold text-navy text-sm xl:text-base 2xl:text-xl mb-1">Oli Mesin & Filter Vario 160</p>
                      <p className="text-xs xl:text-sm 2xl:text-base text-slate-500 font-medium">25 Agustus 2026 • 1 Item</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-navy text-sm xl:text-base 2xl:text-xl mb-1">Rp 120.000</p>
                    <span className="inline-flex items-center gap-1 xl:gap-1.5 text-[10px] xl:text-xs 2xl:text-sm font-bold bg-amber-100 text-amber-700 px-2 py-1 xl:px-3 xl:py-1.5 rounded-full">
                      <Clock size={12} className="xl:w-3.5 xl:h-3.5 2xl:w-4 2xl:h-4" /> Dikirim
                    </span>
                  </div>
                </div>
             </div>
          </div>

        </div>

        {/* KOLOM KANAN (Info Profil, Statistik & Keamanan) */}
        <div className="lg:col-span-4 2xl:col-span-4 space-y-6 lg:space-y-8 xl:space-y-10 2xl:space-y-12">
          
          {/* Card: Foto Profil & Ringkasan */}
          <div className="bg-navy rounded-3xl xl:rounded-[2rem] 2xl:rounded-[2.5rem] p-6 lg:p-8 xl:p-10 2xl:p-12 shadow-lg text-center flex flex-col items-center relative overflow-hidden">
            {/* Ornamen Latar */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-vibrant-orange/10 rounded-full blur-3xl -ml-10 -mb-10"></div>
            
            <div className="relative mb-6 xl:mb-8 z-10">
              <div className="w-32 h-32 xl:w-40 xl:h-40 2xl:w-48 2xl:h-48 rounded-full bg-slate-800 border-4 xl:border-[6px] border-white/20 shadow-xl flex items-center justify-center text-white">
                <User size={64} className="xl:w-20 xl:h-20 2xl:w-24 2xl:h-24 opacity-80" />
              </div>
              <button className="absolute bottom-2 right-2 xl:bottom-4 xl:right-4 w-10 h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 bg-vibrant-orange text-white rounded-full flex items-center justify-center border-[3px] border-navy shadow-lg hover:bg-orange-500 hover:scale-105 transition-all">
                <Camera size={20} className="xl:w-6 xl:h-6 2xl:w-7 2xl:h-7" />
              </button>
            </div>
            <h3 className="font-black text-white text-xl xl:text-2xl 2xl:text-3xl mb-1 xl:mb-2 relative z-10">{formData.name}</h3>
            <p className="text-white/60 font-medium text-sm xl:text-base 2xl:text-lg relative z-10">Member Premium Sejak 2024</p>
            
            {/* Widget Statistik Belanja */}
            <div className="w-full mt-8 xl:mt-10 2xl:mt-12 bg-white/10 backdrop-blur-md rounded-2xl xl:rounded-3xl p-4 xl:p-5 2xl:p-6 grid grid-cols-3 gap-2 relative z-10 border border-white/10">
               <div className="text-center">
                 <p className="text-white/60 text-xs xl:text-sm 2xl:text-base font-bold mb-1">Total</p>
                 <p className="text-white font-black text-lg xl:text-xl 2xl:text-2xl">48</p>
               </div>
               <div className="text-center border-x border-white/10">
                 <p className="text-white/60 text-xs xl:text-sm 2xl:text-base font-bold mb-1">Proses</p>
                 <p className="text-vibrant-orange font-black text-lg xl:text-xl 2xl:text-2xl">1</p>
               </div>
               <div className="text-center">
                 <p className="text-white/60 text-xs xl:text-sm 2xl:text-base font-bold mb-1">Selesai</p>
                 <p className="text-green-400 font-black text-lg xl:text-xl 2xl:text-2xl">47</p>
               </div>
            </div>
          </div>

          {/* Card: Perangkat Aktif & Keamanan */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl xl:rounded-[2rem] 2xl:rounded-[2.5rem] p-6 lg:p-8 xl:p-10 2xl:p-12 shadow-sm">
            <h2 className="text-lg xl:text-xl 2xl:text-2xl font-black text-navy mb-6 xl:mb-8 2xl:mb-10 flex items-center gap-2 2xl:gap-3">
              <Lock className="text-slate-400 2xl:w-7 2xl:h-7" /> Keamanan & Sesi Login
            </h2>
            
            <button className="w-full bg-white border border-slate-200 text-navy font-bold py-3 px-6 xl:py-4 xl:px-8 2xl:py-5 2xl:px-10 rounded-xl xl:rounded-2xl 2xl:rounded-[1.5rem] text-sm xl:text-base 2xl:text-lg flex items-center justify-between hover:bg-slate-100 transition-colors shadow-sm mb-6 xl:mb-8 2xl:mb-10">
              <span className="flex items-center gap-2 2xl:gap-3"><Lock size={18} className="xl:w-5 xl:h-5 2xl:w-6 2xl:h-6" /> Ubah Kata Sandi</span>
              <span className="text-slate-400">&rarr;</span>
            </button>

            <div className="space-y-4 xl:space-y-5 2xl:space-y-6">
              <div className="flex items-start justify-between bg-white p-4 xl:p-5 2xl:p-6 rounded-xl xl:rounded-2xl border border-slate-200">
                <div className="flex items-center gap-3 xl:gap-4">
                  <Smartphone className="text-slate-400 xl:w-6 xl:h-6 2xl:w-8 2xl:h-8" />
                  <div>
                    <p className="font-bold text-navy text-sm xl:text-base 2xl:text-lg">POCO X6 5G</p>
                    <p className="text-xs xl:text-sm 2xl:text-base text-green-500 font-medium mt-0.5">Sedang Aktif • Aplikasi Mobile</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start justify-between bg-white p-4 xl:p-5 2xl:p-6 rounded-xl xl:rounded-2xl border border-slate-200">
                <div className="flex items-center gap-3 xl:gap-4">
                  <Laptop className="text-slate-400 xl:w-6 xl:h-6 2xl:w-8 2xl:h-8" />
                  <div>
                    <p className="font-bold text-navy text-sm xl:text-base 2xl:text-lg">ASUS ExpertBook</p>
                    <p className="text-xs xl:text-sm 2xl:text-base text-slate-400 font-medium mt-0.5">Brave Browser • Terakhir kemarin</p>
                  </div>
                </div>
                <button className="p-2 text-slate-400 hover:text-rose-500 transition-colors" title="Keluar dari perangkat ini">
                  <LogOut size={16} className="xl:w-5 xl:h-5 2xl:w-6 2xl:h-6" />
                </button>
              </div>
            </div>
            
          </div>

        </div>

      </div>
    </div>
  );
}