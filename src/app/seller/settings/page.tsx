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
  ImageIcon,
  ShieldCheck,
  Check,
  Building2,
  Smartphone,
  Plus
} from "lucide-react";

export default function SellerSettings() {
  const [activeMenu, setActiveMenu] = useState("Profil Toko");

  const menus = [
    { name: "Profil Toko", icon: Store, desc: "Informasi dasar toko Anda" },
    { name: "Lokasi & Alamat", icon: MapPin, desc: "Alamat pickup & pengembalian" },
    { name: "Layanan Pengiriman", icon: Truck, desc: "Kurir yang diaktifkan" },
    { name: "Rekening Bank", icon: CreditCard, desc: "Pencairan dana penjualan" },
    { name: "Notifikasi", icon: Bell, desc: "Pemberitahuan & WhatsApp" },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 pb-12 animate-in fade-in duration-300">
      
      {/* PAGE HEADING */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl xl:text-4xl font-black text-navy tracking-tight">
            Pengaturan Toko
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
            Sesuaikan profil toko, lokasi pengiriman, rekening pencairan, dan preferensi akun Anda.
          </p>
        </div>
        <button className="px-5 py-3 sm:px-6 sm:py-3.5 bg-gradient-to-r from-vibrant-orange to-deep-orange hover:opacity-95 text-white font-bold rounded-2xl text-xs sm:text-sm transition-all shadow-[0_4px_14px_rgba(255,107,0,0.35)] hover:shadow-[0_6px_20px_rgba(255,107,0,0.5)] hover:-translate-y-0.5 flex items-center justify-center gap-2 shrink-0">
          <Save size={18} strokeWidth={2.5} />
          <span>Simpan Perubahan</span>
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 sm:gap-8">
        
        {/* SIDEBAR MENU (Scrollable horizontal di HP, Vertical Card di Desktop) */}
        <div className="w-full lg:w-80 shrink-0 flex flex-row lg:flex-col gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
          {menus.map((menu) => {
            const MenuIcon = menu.icon;
            const isActive = activeMenu === menu.name;
            return (
              <button
                key={menu.name}
                onClick={() => setActiveMenu(menu.name)}
                className={`flex-1 lg:flex-none min-w-[200px] lg:min-w-0 flex items-center lg:items-start gap-3.5 p-3.5 sm:p-4 rounded-2xl transition-all duration-300 text-left border ${
                  isActive 
                  ? "bg-white border-orange-200/80 shadow-[0_8px_30px_rgba(1,29,88,0.04)] text-vibrant-orange" 
                  : "bg-white/50 border-transparent hover:bg-white hover:border-slate-200 text-slate-600"
                }`}
              >
                <div className={`p-2.5 rounded-xl transition-colors shrink-0 ${
                  isActive ? "bg-orange-50 text-vibrant-orange" : "bg-slate-100 text-slate-500"
                }`}>
                  <MenuIcon size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className={`text-xs sm:text-sm font-bold truncate ${isActive ? "text-navy" : "text-slate-700"}`}>
                    {menu.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5 font-medium hidden lg:block">{menu.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* CONTENT AREA (SULO Glassmorphism) */}
        <div className="flex-1 bg-white/80 backdrop-blur-xl border border-slate-100 shadow-[0_8px_30px_rgba(1,29,88,0.03)] rounded-3xl p-5 sm:p-8 lg:p-10 relative z-10">
          
          {/* TAB 1: PROFIL TOKO */}
          {activeMenu === "Profil Toko" && (
            <div className="space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              <div className="pb-5 border-b border-slate-100">
                <h2 className="text-lg sm:text-xl font-black text-navy">Profil Toko</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">Logo, banner, dan informasi umum toko Anda.</p>
              </div>

              {/* Upload Logo & Banner */}
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="flex flex-col gap-2 items-center shrink-0 mx-auto sm:mx-0">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-white shadow-md bg-slate-50 flex items-center justify-center relative group overflow-hidden cursor-pointer">
                    <ImageIcon size={32} className="text-slate-300 group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-navy/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <UploadCloud className="text-white" size={24} />
                    </div>
                  </div>
                  <span className="text-xs font-bold text-vibrant-orange hover:underline cursor-pointer">Ubah Logo Toko</span>
                </div>
                
                <div className="flex-1 w-full border-2 border-dashed border-slate-200 hover:border-orange-300 hover:bg-orange-50/30 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer group">
                  <div className="p-3 bg-orange-50 rounded-2xl text-vibrant-orange mb-3 group-hover:scale-110 transition-transform">
                    <UploadCloud size={24} />
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-navy">Upload Banner Toko</p>
                  <p className="text-[11px] text-slate-400 mt-1 font-medium">Format JPG, PNG (Maks. 2MB). Rekomendasi 1200x400px.</p>
                </div>
              </div>

              {/* Form Inputs */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs sm:text-sm font-bold text-navy">Nama Toko</label>
                  <input 
                    type="text" 
                    defaultValue="Afila Motor"
                    className="w-full px-4 py-2.5 sm:py-3 bg-slate-50 border border-slate-200 focus:border-vibrant-orange focus:ring-4 focus:ring-vibrant-orange/10 rounded-xl text-xs sm:text-sm font-medium text-navy transition-all outline-none"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs sm:text-sm font-bold text-navy">Slogan / Tagline Toko</label>
                  <input 
                    type="text" 
                    defaultValue="Suku cadang motor matic original dan terpercaya di Makassar."
                    className="w-full px-4 py-2.5 sm:py-3 bg-slate-50 border border-slate-200 focus:border-vibrant-orange focus:ring-4 focus:ring-vibrant-orange/10 rounded-xl text-xs sm:text-sm font-medium text-navy transition-all outline-none"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs sm:text-sm font-bold text-navy">Deskripsi Toko</label>
                  <textarea 
                    rows={4}
                    defaultValue="Menjual berbagai macam sparepart Vario 160 dan motor matic lainnya. Melayani pengiriman instan untuk area Makassar."
                    className="w-full px-4 py-2.5 sm:py-3 bg-slate-50 border border-slate-200 focus:border-vibrant-orange focus:ring-4 focus:ring-vibrant-orange/10 rounded-xl text-xs sm:text-sm font-medium text-navy transition-all outline-none resize-none"
                  />
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: LOKASI & ALAMAT */}
          {activeMenu === "Lokasi & Alamat" && (
            <div className="space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="pb-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-navy">Alamat Toko (Lokasi Penjemputan)</h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">Alamat ini digunakan oleh kurir saat melakukan pickup barang.</p>
                </div>
                <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-bold border border-emerald-200/80 flex items-center gap-1.5 shrink-0">
                  <ShieldCheck size={14} /> Terverifikasi
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs sm:text-sm font-bold text-navy">Kota / Kecamatan</label>
                  <input 
                    type="text" 
                    defaultValue="Tamalanrea, Kota Makassar, Sulawesi Selatan"
                    className="w-full px-4 py-2.5 sm:py-3 bg-slate-50 border border-slate-200 focus:border-vibrant-orange focus:ring-4 focus:ring-vibrant-orange/10 rounded-xl text-xs sm:text-sm font-medium text-navy transition-all outline-none"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs sm:text-sm font-bold text-navy">Kode Pos</label>
                  <input 
                    type="text" 
                    defaultValue="90245"
                    className="w-full px-4 py-2.5 sm:py-3 bg-slate-50 border border-slate-200 focus:border-vibrant-orange focus:ring-4 focus:ring-vibrant-orange/10 rounded-xl text-xs sm:text-sm font-medium text-navy transition-all outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs sm:text-sm font-bold text-navy">Alamat Lengkap & Patokan</label>
                  <textarea 
                    rows={3}
                    defaultValue="Jl. Perintis Kemerdekaan KM 10. (Depan gerbang Kampus, pagar hitam Afila Motor)"
                    className="w-full px-4 py-2.5 sm:py-3 bg-slate-50 border border-slate-200 focus:border-vibrant-orange focus:ring-4 focus:ring-vibrant-orange/10 rounded-xl text-xs sm:text-sm font-medium text-navy transition-all outline-none resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: LAYANAN PENGIRIMAN */}
          {activeMenu === "Layanan Pengiriman" && (
            <div className="space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="pb-5 border-b border-slate-100">
                <h2 className="text-lg sm:text-xl font-black text-navy">Layanan Pengiriman</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">Aktifkan pilihan ekspedisi yang didukung untuk pengiriman toko Anda.</p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {[
                  { name: "GoSend Instant", desc: "Pengiriman kilat khusus area Makassar (Maks. 2 Jam).", active: true },
                  { name: "GrabExpress Instant", desc: "Pengiriman kilat via ojek online.", active: true },
                  { name: "J&T Express", desc: "Layanan reguler ke seluruh wilayah Indonesia.", active: true },
                  { name: "JNE Reguler & YES", desc: "Layanan kiriman kilat 1 hari sampai.", active: false },
                  { name: "SiCepat REG", desc: "Layanan pengiriman cepat dan terpercaya.", active: false },
                ].map((courier, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl hover:border-orange-200 hover:shadow-sm transition-all">
                    <div className="pr-4 min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-navy">{courier.name}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 font-medium">{courier.desc}</p>
                    </div>

                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input type="checkbox" className="sr-only peer" defaultChecked={courier.active} />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-vibrant-orange/10 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-vibrant-orange"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: REKENING BANK */}
          {activeMenu === "Rekening Bank" && (
            <div className="space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="pb-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-navy">Rekening Bank Utama</h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">Rekening ini digunakan untuk penarikan otomatis hasil penjualan.</p>
                </div>
                <button className="px-3.5 py-2 bg-orange-50 text-vibrant-orange hover:bg-orange-100 font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 border border-orange-200/80">
                  <Plus size={14} /> Tambah Bank
                </button>
              </div>

              {/* Rekening Terhubung Card */}
              <div className="p-5 sm:p-6 bg-gradient-to-br from-navy to-slate-800 rounded-2xl text-white shadow-lg space-y-4 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building2 className="text-vibrant-orange" size={20} />
                    <span className="font-black text-sm tracking-wide">BANK BCA</span>
                  </div>
                  <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-bold rounded-full flex items-center gap-1">
                    <Check size={12} /> Utama
                  </span>
                </div>

                <div>
                  <p className="text-xs text-slate-400 font-medium">Nomor Rekening</p>
                  <p className="text-lg sm:text-xl font-mono font-bold tracking-wider mt-0.5">7820 **** 4892</p>
                </div>

                <div>
                  <p className="text-xs text-slate-400 font-medium">Atas Nama</p>
                  <p className="text-sm font-bold tracking-wide mt-0.5">MUHAMMAD REZA</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: NOTIFIKASI */}
          {activeMenu === "Notifikasi" && (
            <div className="space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="pb-5 border-b border-slate-100">
                <h2 className="text-lg sm:text-xl font-black text-navy">Pengaturan Notifikasi</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">Atur bagaimana sistem memberi tahu Anda tentang aktivitas toko.</p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {[
                  { name: "Pesanan Baru (WhatsApp)", desc: "Terima notifikasi WhatsApp instan saat ada pembeli baru.", active: true, icon: Smartphone },
                  { name: "Email Ringkasan Penjualan", desc: "Laporan harian transaksi toko langsung ke email Anda.", active: true, icon: Bell },
                  { name: "Peringatan Stok Menipis", desc: "Beri tahu jika ada produk dengan stok di bawah 5 unit.", active: true, icon: Bell },
                  { name: "Update Promo & Fitur SULO.dev", desc: "Informasi mengenai promo platform dan pembaruan sistem.", active: false, icon: Bell },
                ].map((notif, idx) => {
                  const NotifIcon = notif.icon;
                  return (
                    <div key={idx} className="flex items-center justify-between p-4 sm:p-5 bg-white border border-slate-200/80 rounded-2xl hover:border-orange-200 hover:shadow-sm transition-all">
                      <div className="flex items-start gap-3 pr-4 min-w-0">
                        <div className="p-2 bg-orange-50 text-vibrant-orange rounded-xl shrink-0 mt-0.5">
                          <NotifIcon size={16} />
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-navy">{notif.name}</h4>
                          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">{notif.desc}</p>
                        </div>
                      </div>

                      <label className="relative inline-flex items-center cursor-pointer shrink-0">
                        <input type="checkbox" className="sr-only peer" defaultChecked={notif.active} />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-vibrant-orange/10 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-vibrant-orange"></div>
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}