"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, Package, ShoppingBag, Settings, 
  Store, LogOut, Bell, ChevronRight, Menu, X, ArrowLeft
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

  return (
    // Latar Belakang Terang dengan Soft Ambient Gradients
    <div className="flex h-screen w-full bg-[#f8fafc] overflow-hidden text-slate-700 font-sans selection:bg-indigo-500/20 relative z-0">
      
      {/* SIDEBAR - 100% Rapat Kiri, Light Glassmorphism */}
      <aside className={`
        fixed lg:relative z-50 h-full w-72 shrink-0
        bg-white/70 backdrop-blur-2xl border-r border-slate-200/60
        shadow-[4px_0_24px_rgba(0,0,0,0.02)]
        transform transition-transform duration-500 ease-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        flex flex-col
      `}>
        {/* Sidebar Header / Logo (3D Effect) */}
        <div className="h-24 flex items-center px-8 border-b border-slate-200/50">
          <Link href="/seller/dashboard" className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center text-white shadow-[0_8px_16px_rgba(249,115,22,0.2)] group-hover:shadow-[0_12px_20px_rgba(249,115,22,0.3)] transition-all duration-300 transform group-hover:scale-105 border border-white">
              <Store size={24} />
            </div>
            <div>
              <span className="font-black text-xl tracking-wide text-slate-800 block leading-none">SELLER</span>
              <span className="text-xs text-indigo-600 font-bold tracking-[0.2em] uppercase">Hub V2.0</span>
            </div>
          </Link>
        </div>

        {/* Sidebar Menu */}
        <div className="flex-1 overflow-y-auto py-8 px-5 space-y-2 no-scrollbar">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 mb-4">Navigasi Utama</p>
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsSidebarOpen(false)}
                className={`
                  relative flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 overflow-hidden
                  ${isActive 
                    ? "text-indigo-700 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-slate-100/50" 
                    : "text-slate-500 hover:text-slate-800 hover:bg-white/50"}
                `}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.4)] rounded-r-md" />
                )}
                <div className="flex items-center gap-3 relative z-10">
                  <Icon size={20} className={isActive ? "text-indigo-600" : "opacity-70"} />
                  <span className="tracking-wide">{item.name}</span>
                </div>
                {isActive && <ChevronRight size={16} className="text-indigo-400" />}
              </Link>
            );
          })}
        </div>

        {/* Sidebar Footer */}
        <div className="p-5 border-t border-slate-200/50 bg-slate-50/50">
          <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-rose-500 hover:text-rose-700 hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all duration-300">
            <LogOut size={18} />
            <span>Tutup Sesi</span>
          </button>
        </div>
      </aside>

      {/* BACKDROP MOBILE */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/20 z-40 lg:hidden backdrop-blur-sm"
        />
      )}

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col h-full relative z-10">
        
        {/* TOPBAR - Light Glassmorphism */}
        <header className="h-24 shrink-0 bg-white/60 backdrop-blur-xl border-b border-slate-200/60 flex items-center justify-between px-6 lg:px-10 z-30 shadow-[0_4px_30px_rgba(0,0,0,0.01)]">
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <h2 className="hidden md:block text-lg font-bold text-slate-800 tracking-wide">
              {menuItems.find(i => i.href === pathname)?.name || "Seller Hub"}
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <Link 
              href="/"
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-slate-200 shadow-sm hover:shadow-md text-xs font-bold text-slate-600 transition-all hover:-translate-y-0.5"
            >
              <ArrowLeft size={14} /> Ke Toko Publik
            </Link>

            <button className="relative w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-all group">
              <Bell size={18} className="group-hover:animate-swing" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white animate-pulse" />
            </button>

            {/* Profile 3D Button */}
            <div className="flex items-center gap-3 pl-5 border-l border-slate-200">
              <div className="text-right hidden md:block">
                <p className="text-sm font-bold text-slate-800 leading-tight">Afila Motor</p>
                <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider">Online</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-blue-500 p-[2px] shadow-[0_4px_12px_rgba(99,102,241,0.3)] cursor-pointer hover:scale-105 transition-transform">
                <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-indigo-600 font-black text-sm">
                  AM
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* SCROLLABLE MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 lg:p-10 z-10 scroll-smooth">
          <div className="max-w-[1600px] mx-auto">
            {children}
          </div>
        </main>
        
        {/* Aksen Cahaya Background (Soft Light Orbs) */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-300/10 rounded-full blur-[100px] -z-10 pointer-events-none translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-300/10 rounded-full blur-[100px] -z-10 pointer-events-none -translate-x-1/3 translate-y-1/3" />
      </div>
    </div>
  );
}