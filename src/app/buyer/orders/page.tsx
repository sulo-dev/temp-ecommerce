"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  PackageX, 
  Package, 
  ChevronRight, 
  Truck, 
  CheckCircle2, 
  Clock, 
  Search, 
  Filter, 
  Store, 
  CalendarClock,
  RotateCcw,
  ArrowUpRight,
  X
} from "lucide-react";

interface OrderItem {
  name: string;
  variant: string;
  store: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  date: string;
  total: number;
  status: "Diproses" | "Dikirim" | "Selesai" | "Dibatalkan";
  itemCount: number;
  items: OrderItem[];
}

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isMounted, setIsMounted] = useState<boolean>(false);

  const tabs = ["Semua", "Diproses", "Dikirim", "Selesai", "Dibatalkan"];

  const mockOrders: Order[] = [
    { 
      id: "INV-2026-8899X", 
      date: "28 Agustus 2026", 
      total: 173000, 
      status: "Dikirim", 
      itemCount: 2, 
      items: [
        { name: "Kopi Hitam Tubruk Kiloan Robusta Asli", variant: "1 Kg - Giling Kasar", store: "Kopi Daeng Makassar", price: 85000, quantity: 1 },
        { name: "Oli Mesin & Gardan Vario 160 Original AHM", variant: "Set Lengkap", store: "Kopi Daeng Makassar", price: 88000, quantity: 1 }
      ]
    },
    { 
      id: "INV-2026-7788Y", 
      date: "20 Agustus 2026", 
      total: 315000, 
      status: "Selesai", 
      itemCount: 2, 
      items: [
        { name: "Cooling Pad Laptop Dual Fan 14 inch", variant: "Hitam", store: "TechZone Official", price: 215000, quantity: 1 },
        { name: "Tempered Glass Anti Spy POCO X6 5G", variant: "Clear", store: "TechZone Official", price: 100000, quantity: 1 }
      ]
    },
    { 
      id: "INV-2026-6677Z", 
      date: "18 Agustus 2026", 
      total: 450000, 
      status: "Selesai", 
      itemCount: 1, 
      items: [
        { name: "Sepatu Basket Pro Series - Size 43", variant: "Red/Black", store: "Sportify Indonesia", price: 450000, quantity: 1 }
      ]
    },
    { 
      id: "INV-2026-5566A", 
      date: "29 Agustus 2026", 
      total: 125000, 
      status: "Diproses", 
      itemCount: 1, 
      items: [
        { name: "Tas Ransel Kuliah Pria Waterproof", variant: "Navy Blue", store: "BagStation", price: 125000, quantity: 1 }
      ]
    },
  ];

  useEffect(() => { 
    setIsMounted(true); 
  }, []);

  if (!isMounted) return null;

  // Logika Filter Produk Berdasarkan Tab & Input Pencarian
  const filteredOrders = mockOrders.filter((order) => {
    const matchesTab = activeTab === "Semua" || order.status === activeTab;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = !query || 
      order.id.toLowerCase().includes(query) ||
      order.items.some(item => item.name.toLowerCase().includes(query) || item.store.toLowerCase().includes(query));

    return matchesTab && matchesSearch;
  });

  const formatRp = (amount: number) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(amount);
  };

  const getStatusStyle = (status: Order["status"]) => {
    switch (status) {
      case "Selesai": 
        return { bg: "bg-emerald-50 text-emerald-600 border-emerald-200/80", icon: <CheckCircle2 size={13} className="shrink-0" /> };
      case "Dikirim": 
        return { bg: "bg-blue-50 text-blue-600 border-blue-200/80", icon: <Truck size={13} className="shrink-0" /> };
      case "Dibatalkan": 
        return { bg: "bg-rose-50 text-rose-600 border-rose-200/80", icon: <PackageX size={13} className="shrink-0" /> };
      default: 
        return { bg: "bg-amber-50 text-amber-600 border-amber-200/80", icon: <Clock size={13} className="shrink-0" /> };
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-300 pb-16">
      
      {/* HEADER PAGE */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-navy tracking-tight">
            Riwayat Pesanan
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1 sm:mt-2">
            Lacak status pengiriman dan riwayat transaksi belanja Anda.
          </p>
        </div>

        {/* SEARCH BAR & FILTER (Responsive Mobile Fix) */}
        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <div className="relative flex-1 md:w-80 lg:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari No. Invoice, Toko, atau Produk..." 
              className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm font-medium text-navy placeholder:text-slate-400 focus:outline-none focus:border-vibrant-orange focus:ring-4 focus:ring-vibrant-orange/10 transition-all shadow-sm"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <button className="p-2.5 bg-white border border-slate-200 rounded-2xl text-slate-500 hover:text-vibrant-orange hover:border-orange-200 transition-all shadow-sm shrink-0">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* HORIZONTAL SCROLLABLE TABS */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-slate-200/80 pb-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          const count = tab === "Semua" 
            ? mockOrders.length 
            : mockOrders.filter(o => o.status === tab).length;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-4 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap transition-all rounded-xl flex items-center gap-2 ${
                isActive 
                  ? "bg-navy text-white shadow-md shadow-navy/20" 
                  : "text-slate-500 hover:text-navy hover:bg-slate-100/70"
              }`}
            >
              <span>{tab}</span>
              <span className={`px-1.5 py-0.5 text-[10px] rounded-full font-black ${
                isActive ? "bg-white/20 text-white" : "bg-slate-200 text-slate-600"
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* EMPTY STATE */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white border border-slate-200/80 rounded-3xl p-8 sm:p-16 flex flex-col items-center justify-center text-center shadow-sm">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 text-slate-300 border border-slate-100">
            <PackageX size={36} strokeWidth={1.5} />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-navy mb-1">Pesanan Tidak Ditemukan</h3>
          <p className="text-xs sm:text-sm text-slate-400 font-medium max-w-xs sm:max-w-md mb-6">
            {searchQuery 
              ? `Tidak ada transaksi yang cocok dengan kata kunci "${searchQuery}".`
              : `Belum ada riwayat pesanan dengan status "${activeTab}".`}
          </p>
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-navy font-bold text-xs rounded-xl transition-all flex items-center gap-2"
            >
              <RotateCcw size={14} /> Reset Pencarian
            </button>
          )}
        </div>
      ) : (
        /* DAFTAR KARTU PESANAN */
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const statusStyle = getStatusStyle(order.status);
            const firstItem = order.items[0];

            return (
              <div 
                key={order.id} 
                className="bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl p-4 sm:p-6 hover:shadow-lg hover:border-orange-200 transition-all duration-300 relative group flex flex-col gap-4"
              >
                {/* 1. Header Kartu: Toko + Status + Tanggal */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="p-1.5 bg-slate-100 rounded-lg text-slate-600 shrink-0">
                      <Store size={14} />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-navy truncate">{firstItem.store}</span>
                    <span className="text-slate-300 hidden sm:inline">•</span>
                    <span className="text-[11px] sm:text-xs font-semibold text-slate-400 hidden sm:flex items-center gap-1">
                      <CalendarClock size={12} /> {order.date}
                    </span>
                  </div>

                  <div className={`px-2.5 py-1 rounded-full text-[11px] font-bold border flex items-center gap-1.5 shrink-0 ${statusStyle.bg}`}>
                    {statusStyle.icon}
                    <span>{order.status}</span>
                  </div>
                </div>

                {/* 2. Isi Kartu: Produk Utama */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 shrink-0 group-hover:bg-orange-50/50 group-hover:text-vibrant-orange transition-colors">
                    <Package size={28} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <Link 
                      href={`/buyer/orders/${order.id}`}
                      className="font-bold text-navy text-sm sm:text-base line-clamp-1 group-hover:text-vibrant-orange transition-colors flex items-center gap-1"
                    >
                      {firstItem.name}
                    </Link>
                    
                    <p className="text-xs text-slate-400 font-medium mt-0.5">{firstItem.variant}</p>
                    
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-slate-500 font-semibold">{firstItem.quantity} x {formatRp(firstItem.price)}</span>
                      {order.itemCount > 1 && (
                        <span className="text-[11px] font-bold text-vibrant-orange bg-orange-50 px-2 py-0.5 rounded-md">
                          +{order.itemCount - 1} produk lainnya
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* 3. Footer Kartu: Total Belanja & Tombol Aksi */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 gap-3">
                  <div>
                    <p className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">Total Belanja</p>
                    <p className="font-black text-navy text-sm sm:text-base">{formatRp(order.total)}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link 
                      href={`/buyer/orders/${order.id}`}
                      className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-navy font-bold text-xs rounded-xl transition-all flex items-center gap-1"
                    >
                      <span>Detail</span>
                      <ChevronRight size={14} />
                    </Link>

                    {order.status === "Selesai" && (
                      <button className="px-3.5 py-2 bg-vibrant-orange hover:bg-orange-600 text-white font-bold text-xs rounded-xl transition-all shadow-sm shadow-orange-500/20 flex items-center gap-1">
                        <RotateCcw size={12} />
                        <span className="hidden sm:inline">Beli Lagi</span>
                      </button>
                    )}

                    {order.status === "Dikirim" && (
                      <button className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-sm shadow-blue-500/20 flex items-center gap-1">
                        <Truck size={12} />
                        <span>Lacak</span>
                      </button>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}