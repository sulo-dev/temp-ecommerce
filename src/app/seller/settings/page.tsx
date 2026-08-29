"use client";

import React, { useState } from "react";
import { 
  Store, 
  MapPin, 
  Truck, 
  CreditCard, 
  Bell, 
  Save, 
  UploadCloud,
  Image as ImageIcon,
  ShieldCheck
} from "lucide-react";

export default function SellerSettings() {
  const [activeMenu, setActiveMenu] = useState("Profil Toko");

  const menus = [
    { name: "Profil Toko", icon: Store, desc: "Informasi dasar toko Anda" },
    { name: "Lokasi & Alamat", icon: MapPin, desc: "Alamat pickup & pengembalian" },
    { name: "Layanan Pengiriman", icon: Truck, desc: "Kurir yang diaktifkan" },
    { name: "Rekening Bank", icon: CreditCard, desc: "Pencairan dana penjualan" },
    { name: "Notifikasi", icon: Bell, desc: "Pemberitahuan & email" },
  ];

  return (
    <div className="space-y-8 pb-10">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl xl:text-4xl font-black text-slate-800 tracking-tight">
            Pengaturan
          </h1>
          <p className="text-sm text-slate-500 mt-2 font-medium">Sesuaikan profil toko, pengiriman, dan preferensi akun Anda.</p>
        </div>
        <button className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl text-sm transition-all shadow-[0_4px_14px_rgba(99,102,241,0.4)] hover:shadow-[0_6px_20px_rgba(99,102,241,0.6)] hover:-translate-y-1 flex items-center gap-2">
          <Save size={18} /> Simpan Perubahan
        </button>
      </div>

      <div className="flex flex-col xl:flex-row gap-8">
        
        {/* SIDEBAR MENU (Kiri) */}
        <div className="w-full xl:w-80 shrink-0 space-y-2">
          {menus.map((menu) => {
            const MenuIcon = menu.icon;
            const isActive = activeMenu === menu.name;
            return (
              <button
                key={menu.name}
                onClick={() => setActiveMenu(menu.name)}
                className={`w-full flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 text-left border ${
                  isActive 
                  ? "bg-white border-indigo-100 shadow-[0_8px_30px_rgba(99,102,241,0.08)]" 
                  : "bg-transparent border-transparent hover:bg-white/60 hover:border-slate-200"
                }`}
              >
                <div className={`p-2.5 rounded-xl transition-colors ${
                  isActive ? "bg-indigo-50 text-indigo-600" : "bg-slate-100 text-slate-500"
                }`}>
                  <MenuIcon size={20} />
                </div>
                <div>
                  <h3 className={`text-sm font-bold ${isActive ? "text-slate-800" : "text-slate-600"}`}>
                    {menu.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 font-medium">{menu.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* CONTENT AREA (Kanan) - Glassmorphism Card */}
        <div className="flex-1 bg-white/80 backdrop-blur-xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.03)] rounded-3xl p-6 sm:p-10 relative z-10">
          
          {activeMenu === "Profil Toko" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              <div className="pb-6 border-b border-slate-100">
                <h2 className="text-xl font-black text-slate-800">Profil Toko</h2>
                <p className="text-sm text-slate-500 mt-1">Logo dan nama toko akan terlihat oleh pembeli.</p>
              </div>

              {/* Upload Logo & Banner */}
              <div className="flex flex-col sm:flex-row gap-8 items-start">
                <div className="flex flex-col gap-3 items-center">
                  <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg bg-slate-50 flex items-center justify-center relative group overflow-hidden cursor-pointer">
                    <ImageIcon size={32} className="text-slate-300 group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <UploadCloud className="text-white" size={24} />
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-500">Ubah Logo</span>
                </div>
                
                <div className="flex-1 w-full border-2 border-dashed border-slate-200 rounded-3xl p-8 flex flex-col items-center justify-center text-center hover:border-indigo-400 hover:bg-indigo-50/50 transition-all cursor-pointer group">
                  <div className="p-3 bg-indigo-50 rounded-full text-indigo-600 mb-3 group-hover:scale-110 transition-transform">
                    <UploadCloud size={24} />
                  </div>
                  <p className="text-sm font-bold text-slate-700">Upload Banner Toko</p>
                  <p className="text-xs text-slate-400 mt-1">Format JPG, PNG (Maks. 2MB). Rekomendasi ukuran 1200x400px.</p>
                </div>
              </div>

              {/* Form Inputs */}
              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Nama Toko</label>
                  <input 
                    type="text" 
                    defaultValue="Afila Motor"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 rounded-xl text-sm font-semibold text-slate-800 transition-all outline-none"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Slogan / Deskripsi Singkat</label>
                  <input 
                    type="text" 
                    defaultValue="Suku cadang motor matic original dan terpercaya di Makassar."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 rounded-xl text-sm font-semibold text-slate-800 transition-all outline-none"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Deskripsi Lengkap</label>
                  <textarea 
                    rows={4}
                    defaultValue="Menjual berbagai macam sparepart Vario 160 dan motor matic lainnya. Melayani pengiriman instan untuk area Makassar."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 rounded-xl text-sm font-semibold text-slate-800 transition-all outline-none resize-none"
                  />
                </div>
              </div>

            </div>
          )}

          {activeMenu === "Lokasi & Alamat" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="pb-6 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black text-slate-800">Alamat Toko (Pickup)</h2>
                  <p className="text-sm text-slate-500 mt-1">Alamat ini digunakan untuk penjemputan oleh kurir.</p>
                </div>
                <div className="px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-bold border border-emerald-100 flex items-center gap-1.5">
                  <ShieldCheck size={14} /> Terverifikasi
                </div>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Kota / Kecamatan</label>
                  <input 
                    type="text" 
                    defaultValue="Tamalanrea, Kota Makassar, Sulawesi Selatan"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 rounded-xl text-sm font-semibold text-slate-800 transition-all outline-none"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Alamat Lengkap (Patokan)</label>
                  <textarea 
                    rows={3}
                    defaultValue="Jl. Perintis Kemerdekaan KM 10. (Depan gerbang Kampus, pagar hitam Afila Motor)"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 rounded-xl text-sm font-semibold text-slate-800 transition-all outline-none resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {activeMenu === "Layanan Pengiriman" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="pb-6 border-b border-slate-100">
                <h2 className="text-xl font-black text-slate-800">Layanan Pengiriman</h2>
                <p className="text-sm text-slate-500 mt-1">Aktifkan kurir yang tersedia di area toko Anda.</p>
              </div>

              <div className="space-y-4">
                {/* Custom Toggle Switches List */}
                {[
                  { name: "GoSend Instant", desc: "Kirim barang dalam waktu maksimal 2 jam.", active: true },
                  { name: "GrabExpress Instant", desc: "Kirim barang dalam waktu maksimal 2 jam.", active: true },
                  { name: "J&T Express", desc: "Layanan reguler seluruh Indonesia.", active: true },
                  { name: "JNE Reguler & YES", desc: "Layanan reguler dan kilat 1 hari sampai.", active: false },
                  { name: "SiCepat REG", desc: "Layanan pengiriman reguler cepat.", active: false },
                ].map((courier, idx) => (
                  <div key={idx} className="flex items-center justify-between p-5 bg-white border border-slate-200 rounded-2xl hover:border-indigo-200 hover:shadow-sm transition-all">
                    <div>
                      <h4 className="text-sm font-bold text-slate-800">{courier.name}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{courier.desc}</p>
                    </div>
                    {/* Toggle Switch Component CSS-only */}
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked={courier.active} />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Anda bisa menambahkan konten untuk Rekening Bank & Notifikasi di sini nanti */}
          {(activeMenu === "Rekening Bank" || activeMenu === "Notifikasi") && (
            <div className="h-64 flex flex-col items-center justify-center text-center animate-in fade-in duration-500">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-300">
                {activeMenu === "Rekening Bank" ? <CreditCard size={32} /> : <Bell size={32} />}
              </div>
              <h3 className="text-lg font-bold text-slate-700">Menu {activeMenu}</h3>
              <p className="text-sm text-slate-500 mt-2 max-w-sm">Pengaturan untuk {activeMenu.toLowerCase()} sedang dalam pengembangan. Silakan kembali lagi nanti.</p>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}