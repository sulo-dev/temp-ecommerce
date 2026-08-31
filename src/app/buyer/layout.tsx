"use client";

import Link from "next/link";
import Image from "next/image"; // 1. Jangan lupa import komponen Image
import { usePathname } from "next/navigation";
import { LayoutDashboard, ShoppingBag, Settings, LogOut, User } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const menuItems = [
    { name: "Ringkasan", href: "/buyer/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Pesanan Saya", href: "/buyer/orders", icon: <ShoppingBag size={20} /> },
    { name: "Pengaturan", href: "/buyer/settings", icon: <Settings size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans w-full">
      
      {/* SIDEBAR */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-200 flex-shrink-0 flex flex-col md:h-screen md:sticky md:top-0 shadow-sm z-10">
        
        {/* LOGO & BRAND */}
        <div className="h-20 flex items-center px-6 border-b border-slate-100">
          <Link href="/" className="flex items-center gap-3 group">
            
            {/* Wadah Logo Lingkaran */}
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-slate-100 shadow-sm shrink-0 group-hover:border-vibrant-orange transition-colors duration-300">
              <Image 
                src="/SuloDev.png" // 2. Pastikan file logo Anda bernama "logo.png" dan berada langsung di dalam folder "public"
                alt="Logo SULO.dev"
                fill
                sizes="40px"
                className="object-cover" 
              />
            </div>

            {/* Teks Brand */}
            <div className="text-2xl font-black tracking-tight text-navy">
              SULO<span className="text-vibrant-orange">.dev</span>
            </div>
            
          </Link>
        </div>
        
        {/* PROFIL USER */}
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-vibrant-orange/10 flex items-center justify-center text-vibrant-orange">
            <User size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-navy">Muhammad Reza</p>
            <p className="text-xs font-medium text-slate-500">Gold Member</p>
          </div>
        </div>

        {/* MENU NAVIGASI */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto custom-scrollbar">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                  isActive 
                    ? "bg-vibrant-orange text-white shadow-md shadow-orange-500/20" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-navy"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* LOGOUT */}
        <div className="p-4 border-t border-slate-100">
          <Link 
            href="/" 
            className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm text-red-500 hover:bg-red-50 transition-all"
          >
            <LogOut size={20} />
            Keluar Akses
          </Link>
        </div>
      </aside>

      {/* KONTEN UTAMA */}
      <main className="flex-1 p-4 md:p-8 w-full max-w-[100vw]">
        {children}
      </main>

    </div>
  );
}