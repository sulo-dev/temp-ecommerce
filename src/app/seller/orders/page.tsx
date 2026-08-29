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
  Download
} from "lucide-react";

export default function SellerOrders() {
  const [activeTab, setActiveTab] = useState("Perlu Dikirim");

  const tabs = [
    { name: "Semua", count: 12 },
    { name: "Perlu Dikirim", count: 4 },
    { name: "Dikirim", count: 5 },
    { name: "Selesai", count: 3 },
    { name: "Dibatalkan", count: 0 },
  ];

  // Data dummy pesanan
  const orders = [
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
    }
  ];

  // Helper untuk format Rupiah
  const formatRp = (angka: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  // Helper render ikon status
  const getStatusConfig = (status: string) => {
    switch(status) {
      case 'Perlu Dikirim': return { icon: Package, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' };
      case 'Dikirim': return { icon: Truck, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' };
      case 'Selesai': return { icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' };
      case 'Dibatalkan': return { icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200' };
      default: return { icon: Clock, color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' };
    }
  };

  return (
    <div className="space-y-8 pb-10">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl xl:text-4xl font-black text-slate-800 tracking-tight">
            Pesanan Masuk
          </h1>
          <p className="text-sm text-slate-500 mt-2 font-medium">Pantau, proses, dan kirim pesanan pelanggan Anda dengan cepat.</p>
        </div>
        <button className="px-6 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl text-sm transition-all shadow-[0_4px_15px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.06)] hover:-translate-y-1 flex items-center gap-2">
          <Download size={18} /> Export Laporan
        </button>
      </div>

      {/* FILTER & TABS (Glassmorphism) */}
      <div className="bg-white/80 backdrop-blur-xl p-4 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.03)] flex flex-col xl:flex-row xl:items-center justify-between gap-4 relative z-20">
        
        {/* Scrollable Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 xl:pb-0">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
                activeTab === tab.name
                  ? "bg-slate-800 text-white shadow-md"
                  : "bg-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-700"
              }`}
            >
              {tab.name}
              <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                activeTab === tab.name ? "bg-white/20 text-white" : "bg-slate-200 text-slate-600"
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="flex items-center gap-3">
          <div className="relative group w-full xl:w-72">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Cari No. Invoice atau Resi..."
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 rounded-xl text-sm font-medium text-slate-700 transition-all outline-none"
            />
          </div>
          <button className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-all shadow-sm">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* DAFTAR PESANAN (Cards 3D) */}
      <div className="space-y-5">
        {orders.map((order, idx) => {
          const statusConfig = getStatusConfig(order.status);
          const StatusIcon = statusConfig.icon;

          return (
            <div key={idx} className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] transition-all duration-300 overflow-hidden flex flex-col group">
              
              {/* Card Header (Invoice ID & Status) */}
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  <div className={`px-3 py-1.5 rounded-xl text-xs font-black tracking-wide border flex items-center gap-2 ${statusConfig.bg} ${statusConfig.color} ${statusConfig.border}`}>
                    <StatusIcon size={14} />
                    {order.status}
                  </div>
                  <span className="text-sm font-bold text-slate-700">{order.id}</span>
                  <div className="w-1 h-1 rounded-full bg-slate-300 hidden sm:block" />
                  <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                    <Clock size={12} /> {order.date}
                  </span>
                </div>
                
                {order.resi && (
                  <div className="text-xs font-bold text-slate-600 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                    Resi: <span className="text-indigo-600 select-all">{order.resi}</span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col xl:flex-row gap-8">
                
                {/* Bagian Kiri: Produk */}
                <div className="flex-1 space-y-4">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                        <Package size={24} className="text-slate-300" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-slate-800">{item.name}</h4>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs font-semibold text-slate-500">{item.qty} x {formatRp(item.price)}</span>
                          <span className="text-sm font-black text-slate-800">{formatRp(item.qty * item.price)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Garis Pemisah Mobile */}
                <div className="w-full h-px bg-slate-100 xl:hidden" />

                {/* Bagian Tengah: Info Pengiriman */}
                <div className="flex-1 space-y-3 xl:border-l xl:border-slate-100 xl:pl-8">
                  <h5 className="text-[11px] font-black uppercase tracking-widest text-slate-400">Info Pengiriman</h5>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl mt-0.5">
                      <Truck size={16} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700">{order.courier}</p>
                      <p className="text-xs font-semibold text-slate-500 mt-1">{order.customer} <span className="text-slate-300 px-1">•</span> {order.phone}</p>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed flex items-start gap-1">
                        <MapPin size={12} className="shrink-0 mt-0.5" />
                        {order.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer (Total & Actions) */}
              <div className="px-6 py-4 bg-white border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-slate-500">Total Belanja (Termasuk Ongkir)</span>
                  <span className="text-lg font-black text-indigo-600">{formatRp(order.total + order.shippingCost)}</span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button className="p-2.5 text-slate-400 hover:text-slate-800 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all shadow-sm">
                    <MoreVertical size={18} />
                  </button>
                  
                  {order.status === 'Perlu Dikirim' && (
                    <>
                      <button className="flex-1 sm:flex-none px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl text-sm hover:bg-slate-50 transition-all shadow-sm flex items-center justify-center gap-2">
                        <Printer size={16} /> Cetak Label
                      </button>
                      <button className="flex-1 sm:flex-none px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm transition-all shadow-[0_4px_14px_rgba(99,102,241,0.4)] hover:shadow-[0_6px_20px_rgba(99,102,241,0.6)] hover:-translate-y-0.5">
                        Atur Pengiriman
                      </button>
                    </>
                  )}

                  {order.status === 'Dikirim' && (
                    <button className="w-full sm:w-auto px-6 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl text-sm hover:bg-slate-50 transition-all shadow-sm flex items-center justify-center gap-2">
                      Lacak Paket <ChevronRight size={16} />
                    </button>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}