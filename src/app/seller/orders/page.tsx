"use client";

import React, { useState } from "react";
import { 
  Search, 
  Filter, 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle,
  Printer,
  Clock,
  MapPin,
  MoreVertical,
  ChevronRight,
  Download,
  PackageX,
  RotateCcw,
  X,
  Phone
} from "lucide-react";

interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

interface Order {
  id: string;
  date: string;
  customer: string;
  phone: string;
  address: string;
  status: "Perlu Dikirim" | "Dikirim" | "Selesai" | "Dibatalkan";
  courier: string;
  resi?: string;
  items: OrderItem[];
  total: number;
  shippingCost: number;
}

export default function SellerOrders() {
  const [activeTab, setActiveTab] = useState<string>("Perlu Dikirim");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const orders: Order[] = [
    {
      id: "INV-2608-001",
      date: "29 Agustus 2026, 14:30 WITA",
      customer: "Budi Santoso",
      phone: "+62 812-3456-7890",
      address: "Jl. Perintis Kemerdekaan No. 10, Tamalanrea, Makassar",
      status: "Perlu Dikirim",
      courier: "J&T Express - Reguler",
      items: [
        { name: "Kampas Rem Vario 160 Original", qty: 2, price: 55000 },
        { name: "Filter Udara Vario 160", qty: 1, price: 45000 }
      ],
      total: 155000,
      shippingCost: 15000,
    },
    {
      id: "INV-2608-002",
      date: "29 Agustus 2026, 10:15 WITA",
      customer: "Andi Wijaya",
      phone: "+62 853-1122-3344",
      address: "Jl. Boulevard, Panakkukang, Makassar",
      status: "Perlu Dikirim",
      courier: "GoSend - Instant",
      items: [
        { name: "Kopi Hitam Tubruk Spesial (1Kg)", qty: 1, price: 85000 }
      ],
      total: 85000,
      shippingCost: 20000,
    },
    {
      id: "INV-2608-003",
      date: "28 Agustus 2026, 16:45 WITA",
      customer: "Siti Aminah",
      phone: "+62 821-9988-7766",
      address: "Jl. Sultan Hasanuddin, Gowa",
      status: "Dikirim",
      resi: "JT1234567890",
      courier: "JNE - YES",
      items: [
        { name: "Oli Mesin Matic 0.8L", qty: 3, price: 60000 }
      ],
      total: 180000,
      shippingCost: 25000,
    },
    {
      id: "INV-2608-004",
      date: "27 Agustus 2026, 11:20 WITA",
      customer: "Reza Rahadian",
      phone: "+62 811-4455-6677",
      address: "Jl. AP Pettarani No. 88, Makassar",
      status: "Selesai",
      resi: "JNE987654321",
      courier: "JNE - Reguler",
      items: [
        { name: "Ban Tubeless Belakang 120/70-14", qty: 1, price: 320000 }
      ],
      total: 320000,
      shippingCost: 30000,
    }
  ];

  const tabs = ["Semua", "Perlu Dikirim", "Dikirim", "Selesai", "Dibatalkan"];

  // Filter Pesanan berdasarkan Tab & Pencarian Live
  const filteredOrders = orders.filter((order) => {
    const matchesTab = activeTab === "Semua" || order.status === activeTab;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = 
      !query || 
      order.id.toLowerCase().includes(query) ||
      order.customer.toLowerCase().includes(query) ||
      order.courier.toLowerCase().includes(query) ||
      (order.resi && order.resi.toLowerCase().includes(query)) ||
      order.items.some(item => item.name.toLowerCase().includes(query));

    return matchesTab && matchesSearch;
  });

  const getTabCount = (tabName: string) => {
    if (tabName === "Semua") return orders.length;
    return orders.filter(o => o.status === tabName).length;
  };

  const formatRp = (angka: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  const getStatusConfig = (status: Order["status"]) => {
    switch(status) {
      case 'Perlu Dikirim': return { icon: Package, color: 'text-vibrant-orange', bg: 'bg-orange-50', border: 'border-orange-200/80' };
      case 'Dikirim': return { icon: Truck, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200/80' };
      case 'Selesai': return { icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200/80' };
      case 'Dibatalkan': return { icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200/80' };
      default: return { icon: Clock, color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' };
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 pb-12 animate-in fade-in duration-300">
      
      {/* PAGE HEADING */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl xl:text-4xl font-black text-navy tracking-tight">
            Pesanan Masuk
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
            Pantau, proses, dan kirim pesanan pelanggan Anda dengan cepat.
          </p>
        </div>
        <button className="px-5 py-3 bg-white border border-slate-200 text-navy font-bold rounded-2xl text-xs sm:text-sm transition-all shadow-sm hover:shadow-md hover:border-orange-200 hover:text-vibrant-orange flex items-center justify-center gap-2 shrink-0">
          <Download size={16} /> 
          <span>Export Laporan</span>
        </button>
      </div>

      {/* FILTER & TABS */}
      <div className="bg-white/80 backdrop-blur-xl p-3 sm:p-4 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgba(1,29,88,0.03)] flex flex-col xl:flex-row xl:items-center justify-between gap-4 relative z-20">
        
        {/* Scrollable Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 xl:pb-0">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            const count = getTabCount(tab);
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
                  isActive
                    ? "bg-navy text-white shadow-md shadow-navy/20"
                    : "bg-transparent text-slate-500 hover:bg-slate-100/70 hover:text-navy"
                }`}
              >
                <span>{tab}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                  isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Search */}
        <div className="flex items-center gap-2.5">
          <div className="relative group w-full xl:w-72">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search size={16} className="text-slate-400 group-focus-within:text-vibrant-orange transition-colors" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari Invoice, Pembeli, Resi..."
              className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 focus:border-vibrant-orange focus:ring-4 focus:ring-vibrant-orange/10 rounded-xl text-xs sm:text-sm font-medium text-navy transition-all outline-none"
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
          <button className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 hover:text-vibrant-orange hover:bg-orange-50 hover:border-orange-200/80 transition-all shadow-sm shrink-0">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* DAFTAR PESANAN */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-100 p-8 sm:p-16 flex flex-col items-center justify-center text-center shadow-sm">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 text-slate-300 border border-slate-100">
            <PackageX size={36} strokeWidth={1.5} />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-navy mb-1">Pesanan Tidak Ditemukan</h3>
          <p className="text-xs sm:text-sm text-slate-400 font-medium max-w-xs sm:max-w-md mb-6">
            {searchQuery 
              ? `Tidak ada transaksi yang cocok dengan kata kunci "${searchQuery}".` 
              : `Belum ada pesanan dalam status "${activeTab}".`}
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
        <div className="space-y-4 sm:space-y-6">
          {filteredOrders.map((order) => {
            const statusConfig = getStatusConfig(order.status);
            const StatusIcon = statusConfig.icon;

            return (
              <div 
                key={order.id} 
                className="bg-white rounded-2xl sm:rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgba(1,29,88,0.03)] hover:shadow-[0_12px_40px_rgba(1,29,88,0.06)] hover:border-orange-200/60 transition-all duration-300 overflow-hidden flex flex-col group"
              >
                
                {/* 1. Header Kartu: Status, Invoice ID, Tanggal */}
                <div className="px-4 sm:px-6 py-3.5 border-b border-slate-100 bg-slate-50/50 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <div className={`px-2.5 py-1 rounded-xl text-[11px] font-black tracking-wide border flex items-center gap-1.5 ${statusConfig.bg} ${statusConfig.color} ${statusConfig.border}`}>
                      <StatusIcon size={13} />
                      <span>{order.status}</span>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-navy">{order.id}</span>
                    <span className="text-slate-300 hidden sm:inline">•</span>
                    <span className="text-[11px] sm:text-xs font-semibold text-slate-400 flex items-center gap-1">
                      <Clock size={12} /> {order.date}
                    </span>
                  </div>
                  
                  {order.resi && (
                    <div className="text-[11px] font-bold text-slate-600 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-sm shrink-0">
                      Resi: <span className="text-vibrant-orange select-all font-black">{order.resi}</span>
                    </div>
                  )}
                </div>

                {/* 2. Isi Kartu: Produk & Info Pengiriman */}
                <div className="p-4 sm:p-6 flex flex-col lg:flex-row gap-5 lg:gap-8">
                  
                  {/* Daftar Produk */}
                  <div className="flex-1 space-y-3 sm:space-y-4">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex items-start gap-3 sm:gap-4">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 text-slate-300 group-hover:bg-orange-50 group-hover:text-vibrant-orange group-hover:border-orange-200/80 transition-colors">
                          <Package size={22} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs sm:text-sm font-bold text-navy line-clamp-1 group-hover:text-vibrant-orange transition-colors">{item.name}</h4>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-xs font-semibold text-slate-400">{item.qty} x {formatRp(item.price)}</span>
                            <span className="text-xs sm:text-sm font-black text-navy">{formatRp(item.qty * item.price)}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pemisah Mobile */}
                  <div className="w-full h-px bg-slate-100 lg:hidden" />

                  {/* Info Pengiriman */}
                  <div className="flex-1 space-y-2.5 lg:border-l lg:border-slate-100 lg:pl-8">
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tujuan & Ekspedisi</h5>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-orange-50 text-vibrant-orange rounded-xl mt-0.5 shrink-0">
                        <Truck size={16} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-bold text-navy">{order.courier}</p>
                        <p className="text-xs font-semibold text-slate-600 mt-0.5 flex items-center gap-1 flex-wrap">
                          <span>{order.customer}</span>
                          <span className="text-slate-300">•</span>
                          <span className="text-slate-400 flex items-center gap-1">
                            <Phone size={11} /> {order.phone}
                          </span>
                        </p>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed flex items-start gap-1 font-medium">
                          <MapPin size={13} className="shrink-0 mt-0.5 text-slate-400" />
                          <span className="line-clamp-2">{order.address}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                </div>

                {/* 3. Footer Kartu: Total Belanja & Tombol Aksi */}
                <div className="px-4 sm:px-6 py-3.5 bg-slate-50/30 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  
                  <div>
                    <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider block">Total Belanja (Plus Ongkir)</span>
                    <span className="text-sm sm:text-base font-black text-vibrant-orange">{formatRp(order.total + order.shippingCost)}</span>
                  </div>

                  {/* Tombol Aksi SULO Styled */}
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button className="p-2.5 text-slate-400 hover:text-navy bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all shadow-sm shrink-0">
                      <MoreVertical size={16} />
                    </button>
                    
                    {order.status === 'Perlu Dikirim' && (
                      <>
                        <button className="flex-1 sm:flex-none px-3.5 py-2 sm:px-4 sm:py-2.5 bg-white border border-slate-200 text-navy font-bold rounded-xl text-xs sm:text-sm hover:bg-slate-50 hover:text-vibrant-orange hover:border-orange-200 transition-all shadow-sm flex items-center justify-center gap-1.5">
                          <Printer size={15} /> 
                          <span>Cetak Label</span>
                        </button>
                        <button className="flex-1 sm:flex-none px-4 py-2 sm:px-5 sm:py-2.5 bg-gradient-to-r from-vibrant-orange to-deep-orange hover:opacity-95 text-white font-bold rounded-xl text-xs sm:text-sm transition-all shadow-[0_4px_14px_rgba(255,107,0,0.35)] hover:shadow-[0_6px_20px_rgba(255,107,0,0.5)]">
                          Atur Pengiriman
                        </button>
                      </>
                    )}

                    {order.status === 'Dikirim' && (
                      <button className="w-full sm:w-auto px-4 py-2 sm:px-5 sm:py-2.5 bg-white border border-slate-200 text-navy font-bold rounded-xl text-xs sm:text-sm hover:bg-slate-50 hover:text-vibrant-orange hover:border-orange-200 transition-all shadow-sm flex items-center justify-center gap-1.5">
                        <span>Lacak Paket</span> 
                        <ChevronRight size={15} />
                      </button>
                    )}

                    {order.status === 'Selesai' && (
                      <button className="w-full sm:w-auto px-4 py-2 sm:px-5 sm:py-2.5 bg-slate-100 text-slate-600 font-bold rounded-xl text-xs sm:text-sm hover:bg-slate-200 hover:text-navy transition-all flex items-center justify-center gap-1">
                        <span>Rincian Selesai</span>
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