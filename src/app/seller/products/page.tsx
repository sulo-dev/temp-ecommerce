"use client";

import React, { useState } from "react";
import { 
  Search, 
  Plus, 
  Filter, 
  Edit, 
  Trash2, 
  MoreHorizontal,
  PackageOpen,
  Image as ImageIcon,
  Tag
} from "lucide-react";

export default function SellerProducts() {
  const [activeTab, setActiveTab] = useState("Semua");

  const tabs = ["Semua", "Aktif", "Draf", "Habis"];

  // Data dummy yang relevan
  const products = [
    { id: "PRD-001", name: "Kampas Rem Vario 160 Original", category: "Sparepart", price: "Rp 55.000", stock: 12, status: "Aktif", sales: 89 },
    { id: "PRD-002", name: "Filter Udara Vario 160", category: "Sparepart", price: "Rp 45.000", stock: 5, status: "Aktif", sales: 65 },
    { id: "PRD-003", name: "Oli Mesin Matic 0.8L", category: "Perawatan", price: "Rp 60.000", stock: 24, status: "Aktif", sales: 150 },
    { id: "PRD-004", name: "Kopi Hitam Tubruk Spesial (1Kg)", category: "Lainnya", price: "Rp 85.000", stock: 45, status: "Draf", sales: 0 },
    { id: "PRD-005", name: "Ban Tubeless Belakang 120/70-14", category: "Sparepart", price: "Rp 320.000", stock: 0, status: "Habis", sales: 42 },
  ];

  return (
    <div className="space-y-8 pb-10">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl xl:text-4xl font-black text-slate-800 tracking-tight">
            Katalog Produk
          </h1>
          <p className="text-sm text-slate-500 mt-2 font-medium">Kelola inventaris, harga, dan ketersediaan barang Anda.</p>
        </div>
        <button className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl text-sm transition-all shadow-[0_4px_14px_rgba(99,102,241,0.4)] hover:shadow-[0_6px_20px_rgba(99,102,241,0.6)] hover:-translate-y-1 flex items-center gap-2">
          <Plus size={18} /> Tambah Produk Baru
        </button>
      </div>

      {/* FILTER & SEARCH BAR (Glassmorphism) */}
      <div className="bg-white/80 backdrop-blur-xl p-4 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.03)] flex flex-col xl:flex-row xl:items-center justify-between gap-4 relative z-20">
        
        {/* Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 xl:pb-0">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                activeTab === tab
                  ? "bg-slate-800 text-white shadow-md"
                  : "bg-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search & Action */}
        <div className="flex items-center gap-3">
          <div className="relative group w-full xl:w-72">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Cari nama produk, SKU..."
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 rounded-xl text-sm font-medium text-slate-700 transition-all outline-none"
            />
          </div>
          <button className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 hover:border-indigo-100 transition-all shadow-sm">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* PRODUCT TABLE (Clean & Elevated) */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left whitespace-nowrap">
            <thead className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-widest font-bold border-b border-slate-100">
              <tr>
                <th className="px-8 py-5">Info Produk</th>
                <th className="px-8 py-5">Kategori</th>
                <th className="px-8 py-5">Harga</th>
                <th className="px-8 py-5">Stok & Terjual</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((product, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60 transition-all group hover:shadow-[0_4px_15px_rgba(0,0,0,0.02)] relative z-10 hover:z-20">
                  
                  {/* Produk Info */}
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 text-slate-400 group-hover:bg-white group-hover:shadow-md transition-all">
                        <ImageIcon size={20} />
                      </div>
                      <div>
                        <div className="font-bold text-slate-800 text-sm group-hover:text-indigo-600 transition-colors">{product.name}</div>
                        <div className="text-[11px] text-slate-400 mt-1 uppercase tracking-wider font-semibold">SKU: {product.id}</div>
                      </div>
                    </div>
                  </td>
                  
                  {/* Kategori */}
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                      <Tag size={14} className="text-slate-400" />
                      {product.category}
                    </div>
                  </td>
                  
                  {/* Harga */}
                  <td className="px-8 py-5 font-black text-slate-800">
                    {product.price}
                  </td>
                  
                  {/* Stok */}
                  <td className="px-8 py-5">
                    <div className="flex flex-col gap-1">
                      <span className={`text-sm font-bold ${
                        product.stock === 0 ? 'text-rose-500' : 
                        product.stock < 10 ? 'text-orange-500' : 'text-emerald-600'
                      }`}>
                        {product.stock} Tersedia
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">
                        {product.sales} Terjual
                      </span>
                    </div>
                  </td>
                  
                  {/* Status */}
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1.5 rounded-xl text-[11px] font-black tracking-wide border inline-flex items-center gap-1.5 ${
                      product.status === 'Aktif' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      product.status === 'Draf' ? 'bg-slate-100 text-slate-500 border-slate-200' :
                      'bg-rose-50 text-rose-600 border-rose-100'
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        product.status === 'Aktif' ? 'bg-emerald-500' :
                        product.status === 'Draf' ? 'bg-slate-400' : 'bg-rose-500'
                      }`} />
                      {product.status}
                    </span>
                  </td>
                  
                  {/* Aksi */}
                  <td className="px-8 py-5 text-center">
                    <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all" title="Edit">
                        <Edit size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all" title="Hapus">
                        <Trash2 size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                    {/* Fallback button when not hovered for mobile */}
                    <button className="p-2 text-slate-400 rounded-xl group-hover:hidden inline-block">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                  
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Paginasi Sederhana */}
        <div className="p-6 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
          <p className="text-sm font-semibold text-slate-500">Menampilkan 1-5 dari 24 produk</p>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 rounded-xl text-sm font-bold text-slate-500 border border-slate-200 bg-white hover:bg-slate-50 hover:text-slate-700 transition-all shadow-sm">
              Sebelumnya
            </button>
            <button className="px-4 py-2 rounded-xl text-sm font-bold text-slate-500 border border-slate-200 bg-white hover:bg-slate-50 hover:text-slate-700 transition-all shadow-sm">
              Selanjutnya
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}