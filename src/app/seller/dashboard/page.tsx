"use client";

import React from "react";
import Link from "next/link";
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  Eye, 
  ArrowUpRight,
  Package,
  MoreVertical,
  Activity,
  Plus
} from "lucide-react";

export default function SellerDashboard() {
  const stats = [
    { 
      title: "Total Pendapatan", 
      value: "Rp 12.450.000", 
      trend: "+14.5%", 
      icon: DollarSign, 
      color: "from-emerald-400 to-emerald-600", 
      iconBg: "bg-emerald-50", 
      iconColor: "text-emerald-600" 
    },
    { 
      title: "Pesanan Aktif", 
      value: "48", 
      trend: "+5.2%", 
      icon: ShoppingBag, 
      color: "from-vibrant-orange to-deep-orange", 
      iconBg: "bg-orange-50", 
      iconColor: "text-vibrant-orange" 
    },
    { 
      title: "Kunjungan Toko", 
      value: "1,240", 
      trend: "-2.1%", 
      icon: Eye, 
      color: "from-blue-400 to-navy", 
      iconBg: "bg-blue-50", 
      iconColor: "text-navy" 
    },
    { 
      title: "Konversi Penjualan", 
      value: "3.8%", 
      trend: "+1.2%", 
      icon: Activity, 
      color: "from-amber-400 to-vibrant-orange", 
      iconBg: "bg-amber-50", 
      iconColor: "text-amber-600" 
    },
  ];

  const recentOrders = [
    { id: "INV-2608-001", customer: "Budi Santoso", total: "Rp 150.000", status: "Proses", date: "Baru saja" },
    { id: "INV-2608-002", customer: "Andi Wijaya", total: "Rp 320.000", status: "Proses", date: "2 jam lalu" },
    { id: "INV-2608-003", customer: "Siti Aminah", total: "Rp 85.000", status: "Kirim", date: "Kemarin" },
    { id: "INV-2608-004", customer: "Reza Rahadian", total: "Rp 210.000", status: "Selesai", date: "Kemarin" },
  ];

  const topProducts = [
    { name: "Kopi Hitam Tubruk Spesial (1Kg)", sales: 124, stock: 45, price: "Rp 85.000" },
    { name: "Kampas Rem Vario 160 Original", sales: 89, stock: 12, price: "Rp 55.000" },
    { name: "Filter Udara Vario 160", sales: 65, stock: 5, price: "Rp 45.000" },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 pb-10 animate-in fade-in duration-300">
      
      {/* PAGE HEADING */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl xl:text-4xl font-black text-navy tracking-tight">
            Command Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
            Sistem pemantauan real-time performa toko Anda.
          </p>
        </div>
        <Link 
          href="/seller/products"
          className="px-5 py-3 sm:px-6 sm:py-3.5 bg-gradient-to-r from-vibrant-orange to-deep-orange hover:opacity-95 text-white font-bold rounded-2xl text-xs sm:text-sm transition-all shadow-[0_4px_14px_rgba(255,107,0,0.35)] hover:shadow-[0_6px_20px_rgba(255,107,0,0.5)] hover:-translate-y-0.5 flex items-center justify-center gap-2"
        >
          <Plus size={18} strokeWidth={2.5} />
          <span>Tambah Produk</span>
        </Link>
      </div>

      {/* 3D LIGHT STATISTIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div 
              key={index} 
              className="group relative bg-white/80 backdrop-blur-xl p-5 sm:p-6 rounded-3xl border border-white shadow-[0_8px_30px_rgba(1,29,88,0.03)] hover:shadow-[0_15px_35px_rgba(1,29,88,0.08)] transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Soft Gradient Overlay on Hover */}
              <div className={`absolute -inset-1 bg-gradient-to-br ${stat.color} rounded-3xl opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500`} />
              
              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 sm:mb-2">{stat.title}</p>
                  <h3 className="text-xl sm:text-2xl xl:text-3xl font-black text-navy">{stat.value}</h3>
                </div>
                <div className={`w-11 h-11 rounded-2xl ${stat.iconBg} flex items-center justify-center shrink-0 shadow-inner`}>
                  <Icon size={20} className={stat.iconColor} />
                </div>
              </div>

              <div className="relative z-10 mt-4 flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold flex items-center gap-1 ${
                  stat.trend.includes('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                }`}>
                  {stat.trend.includes('+') ? <ArrowUpRight size={12} /> : <TrendingUp size={12} className="rotate-180" />}
                  {stat.trend}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">vs minggu lalu</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
        
        {/* LIVE TRANSACTIONS TABLE */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgba(1,29,88,0.03)] overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-black text-navy flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-vibrant-orange shadow-[0_0_8px_rgba(255,107,0,0.8)] animate-pulse" />
                Live Transactions
              </h2>
              <Link 
                href="/seller/orders" 
                className="text-xs sm:text-sm font-bold text-vibrant-orange hover:text-deep-orange transition-colors"
              >
                Lihat Semua
              </Link>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left whitespace-nowrap">
                <thead className="bg-slate-50/80 text-slate-400 text-[11px] uppercase tracking-widest font-bold border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Pelanggan</th>
                    <th className="px-6 py-4">Total</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {recentOrders.map((order, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/60 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="font-bold text-navy">{order.id}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{order.date}</div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-600">{order.customer}</td>
                      <td className="px-6 py-4 font-black text-navy">{order.total}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-xl text-[11px] font-black border ${
                          order.status === 'Proses' ? 'bg-orange-50 text-vibrant-orange border-orange-200/80' :
                          order.status === 'Kirim' ? 'bg-blue-50 text-blue-600 border-blue-200/80' :
                          'bg-emerald-50 text-emerald-600 border-emerald-200/80'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="p-1.5 text-slate-400 hover:text-vibrant-orange hover:bg-orange-50 rounded-xl transition-all">
                          <MoreVertical size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* TRENDING ITEMS */}
        <div>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgba(1,29,88,0.03)] p-5 sm:p-6 h-full flex flex-col justify-between">
            <div>
              <h2 className="text-base sm:text-lg font-black text-navy mb-5">Trending Items</h2>
              <div className="space-y-3.5">
                {topProducts.map((product, idx) => (
                  <div 
                    key={idx} 
                    className="p-3.5 rounded-2xl bg-slate-50/70 border border-slate-100 flex items-center gap-3.5 hover:bg-white hover:shadow-md hover:border-orange-200/60 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 text-slate-400 group-hover:text-vibrant-orange transition-colors">
                      <Package size={20} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs sm:text-sm font-bold text-navy truncate group-hover:text-vibrant-orange transition-colors">
                        {product.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
                        {product.sales} Terjual • <span className={product.stock < 10 ? 'text-vibrant-orange font-bold' : 'text-emerald-600 font-bold'}>Sisa {product.stock}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full mt-6 py-3.5 bg-gradient-to-r from-vibrant-orange to-deep-orange text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md shadow-navy/20 flex items-center justify-center gap-2">
              <span>Analisa Lengkap</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}