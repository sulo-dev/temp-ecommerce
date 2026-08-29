"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { PackageX, Package, ChevronRight, Truck, CheckCircle2, Clock, Search, Filter, Store, CalendarClock } from "lucide-react";

interface Order {
  id: string;
  date: string;
  total: number;
  status: "Semua" | "Diproses" | "Dikirim" | "Selesai" | "Dibatalkan";
  itemCount: number;
  items: { name: string; variant: string; store: string }[];
}

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState("Semua");
  const [isMounted, setIsMounted] = useState(false);

  const tabs = ["Semua", "Diproses", "Dikirim", "Selesai", "Dibatalkan"];

  const mockOrders: Order[] = [
    { 
      id: "INV-2026-8899X", 
      date: "28 Agustus 2026, 14:30 WITA", 
      total: 173000, 
      status: "Dikirim", 
      itemCount: 2, 
      items: [
        { name: "Kopi Hitam Tubruk Kiloan Robusta Asli", variant: "1 Kg - Giling Kasar", store: "Kopi Daeng Makassar" },
        { name: "Oli Mesin & Gardan Vario 160 Original AHM", variant: "Set Lengkap", store: "Makassar Motor Parts" }
      ]
    },
    { 
      id: "INV-2026-7788Y", 
      date: "20 Agustus 2026, 09:15 WITA", 
      total: 315000, 
      status: "Selesai", 
      itemCount: 2, 
      items: [
        { name: "Cooling Pad Laptop Dual Fan 14 inch", variant: "Hitam", store: "TechZone Official" },
        { name: "Tempered Glass Anti Spy POCO X6 5G", variant: "Clear", store: "TechZone Official" }
      ]
    },
    { 
      id: "INV-2026-6677Z", 
      date: "18 Agustus 2026, 16:45 WITA", 
      total: 450000, 
      status: "Selesai", 
      itemCount: 1, 
      items: [
        { name: "Sepatu Basket Pro Series - Size 43", variant: "Red/Black", store: "Sportify Indonesia" }
      ]
    },
    { 
      id: "INV-2026-5566A", 
      date: "29 Agustus 2026, 07:10 WITA", 
      total: 125000, 
      status: "Diproses", 
      itemCount: 1, 
      items: [
        { name: "Tas Ransel Kuliah Pria Waterproof", variant: "Navy Blue", store: "BagStation" }
      ]
    },
  ];

  useEffect(() => { setIsMounted(true); }, []);
  if (!isMounted) return null;

  const filteredOrders = activeTab === "Semua" ? mockOrders : mockOrders.filter(o => o.status === activeTab);

  const getStatusStyle = (status: Order["status"]) => {
    switch (status) {
      case "Selesai": return { bg: "bg-green-50", text: "text-green-600", border: "border-green-200", icon: <CheckCircle2 size={16} /> };
      case "Dikirim": return { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200", icon: <Truck size={16} /> };
      case "Dibatalkan": return { bg: "bg-rose-50", text: "text-rose-600", border: "border-rose-200", icon: <PackageX size={16} /> };
      default: return { bg: "bg-orange-50", text: "text-vibrant-orange", border: "border-orange-200", icon: <Clock size={16} /> };
    }
  };

  return (
    <div className="w-full 2xl:max-w-[1920px] mx-auto px-4 md:px-8 lg:px-12 xl:px-16 2xl:px-20 space-y-6 lg:space-y-10 animate-in fade-in duration-300 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-black text-navy tracking-tight">Riwayat Pesanan</h1>
          <p className="text-slate-500 font-medium text-base mt-2 lg:mt-3 xl:text-lg 2xl:text-xl">Kelola transaksi dan lacak status pengiriman barang Anda dengan mudah.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-[28rem] lg:w-[32rem] 2xl:w-[40rem]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari invoice, produk, atau toko..." 
              className="w-full pl-12 pr-4 py-3 2xl:py-4 bg-white border border-slate-200 rounded-xl text-sm xl:text-base 2xl:text-lg focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy transition-all shadow-sm"
            />
          </div>
          <button className="p-3 2xl:p-4 bg-white border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50 transition-colors shadow-sm">
            <Filter size={20} className="2xl:w-6 2xl:h-6" />
          </button>
        </div>
      </div>

      <div className="flex overflow-x-auto pb-2 hide-scrollbar gap-2 lg:gap-4 2xl:gap-6 border-b border-slate-200">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 xl:px-8 2xl:px-10 py-3 2xl:py-4 text-sm xl:text-base 2xl:text-lg font-bold whitespace-nowrap border-b-2 transition-all ${
              activeTab === tab ? "border-navy text-navy" : "border-transparent text-slate-400 hover:text-slate-600 hover:border-slate-300"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-16 xl:p-24 2xl:p-32 flex flex-col items-center justify-center text-center shadow-sm">
          <div className="w-24 h-24 xl:w-32 xl:h-32 2xl:w-40 2xl:h-40 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-slate-300">
            <PackageX size={48} strokeWidth={1.5} className="xl:w-16 xl:h-16 2xl:w-20 2xl:h-20" />
          </div>
          <h3 className="text-2xl xl:text-3xl 2xl:text-4xl font-bold text-navy mb-2">Pesanan tidak ditemukan</h3>
          <p className="text-slate-500 xl:text-lg 2xl:text-xl mb-8 max-w-md xl:max-w-lg 2xl:max-w-2xl">Tidak ada transaksi dengan status {activeTab} untuk saat ini.</p>
        </div>
      ) : (
        <div className="space-y-4 lg:space-y-6 2xl:space-y-8">
          {filteredOrders.map((order) => {
            const statusStyle = getStatusStyle(order.status);
            return (
              <Link key={order.id} href={`/dashboard/orders/${order.id}`} className="block bg-white border border-slate-200 rounded-2xl xl:rounded-3xl 2xl:rounded-[2rem] p-5 lg:p-6 xl:p-8 2xl:p-10 hover:shadow-xl hover:border-orange-200 transition-all duration-300 group">
                <div className="flex flex-col lg:flex-row lg:items-center gap-6 xl:gap-8 2xl:gap-12">
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3 xl:mb-4 2xl:mb-5">
                      <Store size={16} className="text-slate-400 xl:w-5 xl:h-5 2xl:w-6 2xl:h-6" />
                      <span className="text-sm xl:text-base 2xl:text-lg font-bold text-slate-700">{order.items[0].store}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-sm xl:text-base 2xl:text-lg text-slate-500 flex items-center gap-1.5">
                        <CalendarClock size={14} className="xl:w-4 xl:h-4 2xl:w-5 2xl:h-5" /> {order.date.split(',')[0]}
                      </span>
                    </div>
                    
                    <div className="flex items-start gap-4 xl:gap-6 2xl:gap-8">
                      <div className="w-16 h-16 xl:w-20 xl:h-20 2xl:w-24 2xl:h-24 rounded-xl xl:rounded-2xl 2xl:rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 shrink-0 group-hover:bg-orange-50 group-hover:text-vibrant-orange transition-colors">
                        <Package size={28} className="xl:w-8 xl:h-8 2xl:w-10 2xl:h-10" />
                      </div>
                      <div>
                        <h4 className="font-bold text-navy text-base lg:text-lg xl:text-xl 2xl:text-2xl truncate group-hover:text-vibrant-orange transition-colors">{order.items[0].name}</h4>
                        <p className="text-slate-500 text-sm xl:text-base 2xl:text-lg mt-1 2xl:mt-2">{order.items[0].variant}</p>
                        {order.itemCount > 1 && (
                          <p className="text-slate-400 text-xs xl:text-sm 2xl:text-base font-semibold mt-2 2xl:mt-3 bg-slate-50 inline-block px-2 xl:px-3 2xl:px-4 py-1 2xl:py-1.5 rounded-md">
                            + {order.itemCount - 1} produk lainnya
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-row lg:flex-col justify-between items-center lg:items-end gap-4 border-t lg:border-t-0 border-slate-100 pt-4 lg:pt-0 lg:pl-8 xl:pl-12 2xl:pl-16 lg:border-l lg:w-80 xl:w-[28rem] 2xl:w-[32rem] shrink-0">
                    <div className="text-left lg:text-right w-full">
                      <p className="text-slate-400 text-xs xl:text-sm 2xl:text-base font-bold uppercase tracking-wider mb-1 xl:mb-2 2xl:mb-3">Total Belanja</p>
                      <p className="font-black text-navy text-lg lg:text-xl xl:text-2xl 2xl:text-3xl">Rp {order.total.toLocaleString("id-ID")}</p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row lg:flex-row items-center gap-3 w-full justify-end xl:mt-2 2xl:mt-4">
                      <div className={`flex items-center justify-center gap-1.5 px-3 py-1.5 xl:px-4 xl:py-2 2xl:px-5 2xl:py-2.5 rounded-lg xl:rounded-xl 2xl:rounded-2xl border text-xs sm:text-sm xl:text-base 2xl:text-lg font-bold w-full sm:w-auto ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}>
                        {statusStyle.icon}
                        <span>{order.status}</span>
                      </div>
                      <button className="hidden sm:flex items-center justify-center bg-navy text-white px-4 py-1.5 xl:px-5 xl:py-2 2xl:px-6 2xl:py-2.5 rounded-lg xl:rounded-xl 2xl:rounded-2xl text-sm xl:text-base 2xl:text-lg font-bold hover:bg-navy/90 transition-colors whitespace-nowrap">
                        Beli Lagi
                      </button>
                    </div>
                  </div>
                  
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}