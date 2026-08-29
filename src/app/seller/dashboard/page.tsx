"use client";

import React from "react";
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  Eye, 
  ArrowUpRight,
  Package,
  MoreVertical,
  Activity
} from "lucide-react";

export default function SellerDashboard() {
  const stats = [
    { title: "Total Pendapatan", value: "Rp 12.450.000", trend: "+14.5%", icon: DollarSign, color: "from-emerald-400 to-emerald-500", shadow: "shadow-emerald-500/20", iconBg: "bg-emerald-50", iconColor: "text-emerald-600" },
    { title: "Pesanan Aktif", value: "48", trend: "+5.2%", icon: ShoppingBag, color: "from-orange-400 to-rose-400", shadow: "shadow-orange-500/20", iconBg: "bg-orange-50", iconColor: "text-orange-600" },
    { title: "Kunjungan Toko", value: "1,240", trend: "-2.1%", icon: Eye, color: "from-blue-400 to-indigo-500", shadow: "shadow-blue-500/20", iconBg: "bg-blue-50", iconColor: "text-blue-600" },
    { title: "Konversi Penjualan", value: "3.8%", trend: "+1.2%", icon: Activity, color: "from-purple-400 to-purple-500", shadow: "shadow-purple-500/20", iconBg: "bg-purple-50", iconColor: "text-purple-600" },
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
    <div className="space-y-8 pb-10">
      
      {/* HEADER Teks Terang */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl xl:text-4xl font-black text-slate-800 tracking-tight">
            Command Center
          </h1>
          <p className="text-sm text-slate-500 mt-2 font-medium">Sistem pemantauan real-time performa toko Anda.</p>
        </div>
        <button className="px-6 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl text-sm transition-all shadow-[0_4px_15px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.06)] hover:-translate-y-1 flex items-center gap-2">
          <Package size={18} /> Tambah Produk
        </button>
      </div>

      {/* 3D LIGHT STATISTIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="group relative bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2 overflow-hidden">
              {/* Soft Gradient Overlay on Hover */}
              <div className={`absolute -inset-1 bg-gradient-to-br ${stat.color} rounded-3xl opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />
              
              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{stat.title}</p>
                  <h3 className="text-2xl xl:text-3xl font-black text-slate-800">{stat.value}</h3>
                </div>
                <div className={`w-12 h-12 rounded-2xl ${stat.iconBg} flex items-center justify-center shadow-inner`}>
                  <Icon size={22} className={stat.iconColor} />
                </div>
              </div>
              <div className="relative z-10 mt-5 flex items-center gap-2">
                <span className={`px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 ${stat.trend.includes('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                  {stat.trend.includes('+') ? <ArrowUpRight size={14} /> : <TrendingUp size={14} className="rotate-180" />}
                  {stat.trend}
                </span>
                <span className="text-xs text-slate-400 font-medium">vs minggu lalu</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* PESANAN TERBARU (CLEAN TABLE) */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden relative">
            
            <div className="p-6 xl:p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-slate-800 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)] animate-pulse" />
                  Live Transactions
                </h2>
              </div>
              <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                View All
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left whitespace-nowrap">
                <thead className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-widest font-bold border-b border-slate-100">
                  <tr>
                    <th className="px-8 py-5">Order ID</th>
                    <th className="px-8 py-5">Pelanggan</th>
                    <th className="px-8 py-5">Total</th>
                    <th className="px-8 py-5">Status</th>
                    <th className="px-8 py-5 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentOrders.map((order, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-5">
                        <div className="font-bold text-slate-700">{order.id}</div>
                        <div className="text-[11px] text-slate-400 mt-1 uppercase tracking-wider">{order.date}</div>
                      </td>
                      <td className="px-8 py-5 font-semibold text-slate-600">{order.customer}</td>
                      <td className="px-8 py-5 font-black text-slate-800">{order.total}</td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1.5 rounded-xl text-xs font-black tracking-wide border ${
                          order.status === 'Proses' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                          order.status === 'Kirim' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                          'bg-emerald-50 text-emerald-600 border-emerald-100'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-center">
                        <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                          <MoreVertical size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* PRODUK TERLARIS (ELEVATED LIST) */}
        <div>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 xl:p-8 h-full">
            <h2 className="text-xl font-black text-slate-800 mb-6">Trending Items</h2>
            
            <div className="space-y-4">
              {topProducts.map((product, idx) => (
                <div key={idx} className="group relative p-4 rounded-2xl bg-white border border-slate-100 hover:border-slate-200 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/50">
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                      <Package size={24} className="text-slate-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-700 truncate group-hover:text-indigo-600 transition-colors">{product.name}</h4>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="text-xs font-bold text-slate-500">{product.sales} Terjual</span>
                        <div className="w-1 h-1 rounded-full bg-slate-300" />
                        <span className={`text-xs font-black ${product.stock < 10 ? 'text-orange-500' : 'text-emerald-500'}`}>
                          Sisa {product.stock}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm rounded-xl transition-all shadow-[0_4px_14px_rgba(99,102,241,0.4)] hover:shadow-[0_6px_20px_rgba(99,102,241,0.6)]">
              Analisa Lengkap
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}