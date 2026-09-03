"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Settings, 
  LogOut, 
  User, 
  Menu, 
  X, 
  ChevronRight, 
  ArrowLeft 
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { name: "Ringkasan", href: "/buyer/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Pesanan Saya", href: "/buyer/orders", icon: <ShoppingBag size={20} /> },
    { name: "Pengaturan", href: "/buyer/settings", icon: <Settings size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans w-full relative">
      
      {/* HEADER MOBILE (Tampil hanya pada layar HP / md:hidden) */}
      <header className="md:hidden sticky top-0 z-30 bg-white border-b border-slate-200 h-16 px-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 text-slate-600 hover:text-vibrant-orange hover:bg-orange-50 rounded-xl transition-all"
            aria-label="Toggle Menu"
          >
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-slate-100 shrink-0">
              <Image 
                src="/SuloDev.png" 
                alt="Logo SULO.dev"
                fill
                sizes="32px"
                className="object-cover" 
              />
            </div>
            <span className="text-xl font-black text-navy">
              SULO<span className="text-vibrant-orange">.dev</span>
            </span>
          </Link>
        </div>

        <Link
          href="/"
          className="text-xs font-bold text-slate-500 hover:text-vibrant-orange flex items-center gap-1 transition-colors"
        >
          <ArrowLeft size={14} /> Beranda
        </Link>
      </header>

      {/* BACKDROP MOBILE (Latar Belakang Gelap Buram saat Drawer Buka) */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-navy/40 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      {/* SIDEBAR (Drawer Slide-In di HP, Sticky di Desktop) */}
      <aside className={`
        fixed md:sticky top-0 left-0 bottom-0 z-50 md:z-10
        h-full md:h-screen w-72 md:w-64 shrink-0
        bg-white border-r border-slate-200 shadow-2xl md:shadow-sm
        transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        flex flex-col justify-between
      `}>
        
        <div className="flex flex-col h-full overflow-y-auto custom-scrollbar">
          
          {/* LOGO & BRAND (HEADER SIDEBAR) */}
          <div className="h-20 flex items-center justify-between px-6 border-b border-slate-100 shrink-0">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-slate-100 shadow-sm shrink-0 group-hover:border-vibrant-orange transition-colors duration-300">
                <Image 
                  src="/SuloDev.png" 
                  alt="Logo SULO.dev"
                  fill
                  sizes="40px"
                  className="object-cover" 
                />
              </div>

              <div className="text-2xl font-black tracking-tight text-navy">
                SULO<span className="text-vibrant-orange">.dev</span>
              </div>
            </Link>

            {/* Tombol Tutup untuk Mobile Drawer */}
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden p-1.5 text-slate-400 hover:text-vibrant-orange hover:bg-orange-50 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          
          {/* PROFIL USER */}
          <div className="p-6 border-b border-slate-100 flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-full bg-vibrant-orange/10 flex items-center justify-center text-vibrant-orange shrink-0">
              <User size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-navy truncate">Muhammad Reza</p>
              <p className="text-xs font-medium text-slate-500">Gold Member</p>
            </div>
          </div>

          {/* MENU NAVIGASI */}
          <nav className="flex-1 p-4 space-y-1.5">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link 
                  key={item.name} 
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                    isActive 
                      ? "bg-vibrant-orange text-white shadow-md shadow-orange-500/20" 
                      : "text-slate-500 hover:bg-slate-50 hover:text-navy"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.name}</span>
                  </div>
                  {isActive && <ChevronRight size={16} className="text-white/80" />}
                </Link>
              );
            })}
          </nav>

          {/* LOGOUT */}
          <div className="p-4 border-t border-slate-100 shrink-0">
            <Link 
              href="/" 
              className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm text-red-500 hover:bg-red-50 transition-all"
            >
              <LogOut size={20} />
              <span>Keluar Akses</span>
            </Link>
          </div>

        </div>
      </aside>

      {/* KONTEN UTAMA */}
      <main className="flex-1 p-4 md:p-8 w-full min-w-0">
        {children}
      </main>

    </div>
  );
}