"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, Package, ShoppingBag, Settings, 
  LogOut, Bell, ChevronRight, Menu, X, ArrowLeft,
  Sparkles, Store
} from "lucide-react";

export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", href: "/seller/dashboard", icon: LayoutDashboard },
    { name: "Kelola Produk", href: "/seller/products", icon: Package },
    { name: "Pesanan Masuk", href: "/seller/orders", icon: ShoppingBag },
    { name: "Pengaturan Toko", href: "/seller/settings", icon: Settings },
  ];

  const currentMenu = menuItems.find(i => i.href === pathname) || { name: "Seller Hub", href: "/seller/dashboard" };

  return (
    <div className="flex h-screen w-full bg-[#f8fafc] overflow-hidden text-slate-700 font-sans selection:bg-vibrant-orange/20 relative z-0">
      
      {/* SIDEBAR - SULO Glassmorphism 3D */}
      <aside className={`
        fixed lg:relative z-50 h-full w-72 shrink-0
        bg-white/85 backdrop-blur-2xl border-r border-slate-200/80
        shadow-[8px_0_30px_rgba(1,29,88,0.03)]
        transform transition-transform duration-500 ease-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        flex flex-col justify-between
      `}>
        {/* Sidebar Header / Logo */}
        <div>
          <div className="h-20 flex items-center px-6 border-b border-slate-100">
            <Link href="/seller/dashboard" className="flex items-center gap-3 group">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-[0_4px_15px_rgba(255,107,0,0.25)] group-hover:shadow-[0_6px_22px_rgba(255,107,0,0.45)] transition-all duration-300 transform group-hover:scale-105 shrink-0">
                <Image 
                  src="/SuloDev.png" 
                  alt="Logo SULO.dev"
                  fill
                  sizes="44px"
                  className="object-cover" 
                />
              </div>
              <div>
                <div className="font-black text-xl tracking-tight text-navy leading-none">
                  SULO<span className="text-vibrant-orange">.dev</span>
                </div>
                <span className="text-[10px] text-slate-400 font-bold tracking-[0.25em] uppercase block mt-1">Seller Hub</span>
              </div>
            </Link>
          </div>

          {/* Toko Badge SULO Palette */}
          <div className="p-3.5 mx-4 my-4 bg-orange-50/60 rounded-2xl border border-orange-200/60 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-vibrant-orange to-deep-orange flex items-center justify-center text-white font-black text-xs shadow-md shadow-orange-500/20 shrink-0">
              AM
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-navy truncate">Afila Motor</p>
              <p className="text-[10px] font-bold text-emerald-600 flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Official Store
              </p>
            </div>
          </div>

          {/* Sidebar Menu SULO Styled */}
          <div className="px-4 space-y-1.5">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 mb-3">Navigasi Utama</p>
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`
                    relative flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 overflow-hidden
                    ${isActive 
                      ? "text-vibrant-orange bg-orange-50/80 shadow-[0_4px_20px_rgba(255,107,0,0.12)] border border-orange-200/80" 
                      : "text-slate-500 hover:text-navy hover:bg-slate-100/70"}
                  `}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-vibrant-orange rounded-r-md shadow-[0_0_12px_rgba(255,107,0,0.8)]" />
                  )}
                  <div className="flex items-center gap-3 relative z-10">
                    <Icon size={18} className={isActive ? "text-vibrant-orange" : "opacity-60"} />
                    <span className="tracking-wide">{item.name}</span>
                  </div>
                  {isActive && <ChevronRight size={14} className="text-vibrant-orange/70" />}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <button className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold text-rose-500 hover:text-rose-700 hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all duration-300">
            <LogOut size={16} />
            <span>Tutup Sesi</span>
          </button>
        </div>
      </aside>

      {/* BACKDROP MOBILE */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-navy/20 z-40 lg:hidden backdrop-blur-sm"
        />
      )}

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col h-full relative z-10 min-w-0">
        
        {/* UNIFIED TOPBAR HEADER (SULO Brand Glassmorphism) */}
        <header className="h-20 shrink-0 bg-white/75 backdrop-blur-2xl border-b border-slate-200/80 flex items-center justify-between px-6 lg:px-10 z-30 shadow-[0_4px_25px_rgba(1,29,88,0.02)]">
          
          {/* Kiri: Toggle Mobile + Breadcrumb SULO */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 rounded-xl bg-white border border-slate-200 shadow-sm text-navy hover:text-vibrant-orange hover:bg-orange-50 transition-colors"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Breadcrumb SULO Theme */}
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
              <span className="text-slate-400 hidden sm:inline-block">Seller Hub</span>
              <ChevronRight size={14} className="text-slate-300 hidden sm:inline-block" />
              <div className="px-3 py-1 bg-orange-50 border border-orange-200/80 text-vibrant-orange rounded-lg shadow-sm flex items-center gap-1.5 font-bold">
                <Sparkles size={13} />
                <span>{currentMenu.name}</span>
              </div>
            </div>
          </div>

          {/* Kanan: Toko Publik, Notifikasi & User Profile */}
          <div className="flex items-center gap-3 sm:gap-5">
            <Link 
              href="/"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md text-xs font-bold text-navy hover:text-vibrant-orange transition-all hover:-translate-y-0.5"
            >
              <ArrowLeft size={14} /> Toko Publik
            </Link>

            <button className="relative p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm text-slate-500 hover:text-vibrant-orange hover:bg-orange-50 transition-all group">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-vibrant-orange rounded-full border-2 border-white animate-pulse" />
            </button>

            {/* Profile Avatar 3D SULO */}
            <div className="flex items-center gap-3 pl-3 sm:pl-5 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-navy leading-tight">Muhammad Reza</p>
                <p className="text-[10px] text-slate-400 font-semibold">Pemilik Toko</p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-vibrant-orange to-deep-orange p-[2px] shadow-[0_4px_12px_rgba(255,107,0,0.25)] cursor-pointer hover:scale-105 transition-transform">
                <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center text-navy font-black text-xs">
                  MR
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* SCROLLABLE MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-10 z-10 scroll-smooth">
          <div className="max-w-[1600px] mx-auto">
            {children}
          </div>
        </main>
        
        {/* Background Ambient Glows SULO */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-vibrant-orange/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-navy/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      </div>
    </div>
  );
}