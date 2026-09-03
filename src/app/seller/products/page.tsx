"use client";

import React, { useState } from "react";
import { 
  Search, 
  Plus, 
  Filter, 
  Edit, 
  Trash2, 
  MoreHorizontal,
  ImageIcon,
  Tag,
  PackageX,
  RotateCcw,
  X
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  stock: number;
  status: "Aktif" | "Draf" | "Habis";
  sales: number;
}

export default function SellerProducts() {
  const [activeTab, setActiveTab] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const products: Product[] = [
    { id: "PRD-001", name: "Kampas Rem Vario 160 Original", category: "Sparepart", price: "Rp 55.000", stock: 12, status: "Aktif", sales: 89 },
    { id: "PRD-002", name: "Filter Udara Vario 160", category: "Sparepart", price: "Rp 45.000", stock: 5, status: "Aktif", sales: 65 },
    { id: "PRD-003", name: "Oli Mesin Matic 0.8L", category: "Perawatan", price: "Rp 60.000", stock: 24, status: "Aktif", sales: 150 },
    { id: "PRD-004", name: "Kopi Hitam Tubruk Spesial (1Kg)", category: "Lainnya", price: "Rp 85.000", stock: 45, status: "Draf", sales: 0 },
    { id: "PRD-005", name: "Ban Tubeless Belakang 120/70-14", category: "Sparepart", price: "Rp 320.000", stock: 0, status: "Habis", sales: 42 },
  ];

  const tabs = ["Semua", "Aktif", "Draf", "Habis"];

  // Filter Produk berdasarkan Tab & Keyword Pencarian Live
  const filteredProducts = products.filter((product) => {
    const matchesTab = activeTab === "Semua" || product.status === activeTab;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = 
      !query || 
      product.name.toLowerCase().includes(query) || 
      product.id.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);

    return matchesTab && matchesSearch;
  });

  const getTabCount = (tabName: string) => {
    if (tabName === "Semua") return products.length;
    return products.filter((p) => p.status === tabName).length;
  };

  return (
    <div className="space-y-6 sm:space-y-8 pb-12 animate-in fade-in duration-300">
      
      {/* PAGE HEADING */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl xl:text-4xl font-black text-navy tracking-tight">
            Katalog Produk
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 sm:mt-2 font-medium">
            Kelola inventaris, harga, dan ketersediaan barang toko Anda.
          </p>
        </div>
        <button className="px-5 py-3 sm:px-6 sm:py-3.5 bg-gradient-to-r from-vibrant-orange to-deep-orange hover:opacity-95 text-white font-bold rounded-2xl text-xs sm:text-sm transition-all shadow-[0_4px_14px_rgba(255,107,0,0.35)] hover:shadow-[0_6px_20px_rgba(255,107,0,0.5)] hover:-translate-y-0.5 flex items-center justify-center gap-2">
          <Plus size={18} strokeWidth={2.5} />
          <span>Tambah Produk Baru</span>
        </button>
      </div>

      {/* FILTER & SEARCH BAR SULO STYLED */}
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

        {/* Live Search Input */}
        <div className="flex items-center gap-2.5">
          <div className="relative group w-full xl:w-72">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search size={16} className="text-slate-400 group-focus-within:text-vibrant-orange transition-colors" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk, SKU, kategori..."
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

      {/* TABLE DAFTAR PRODUK */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-100 p-8 sm:p-16 flex flex-col items-center justify-center text-center shadow-sm">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 text-slate-300 border border-slate-100">
            <PackageX size={36} strokeWidth={1.5} />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-navy mb-1">Produk Tidak Ditemukan</h3>
          <p className="text-xs sm:text-sm text-slate-400 font-medium max-w-xs sm:max-w-md mb-6">
            {searchQuery 
              ? `Tidak ada produk yang cocok dengan kata kunci "${searchQuery}".` 
              : `Belum ada produk dalam kategori status "${activeTab}".`}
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
        <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgba(1,29,88,0.03)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left whitespace-nowrap">
              <thead className="bg-slate-50/80 text-slate-400 text-[11px] sm:text-xs uppercase tracking-widest font-bold border-b border-slate-100">
                <tr>
                  <th className="px-6 sm:px-8 py-4 sm:py-5">Info Produk</th>
                  <th className="px-6 sm:px-8 py-4 sm:py-5">Kategori</th>
                  <th className="px-6 sm:px-8 py-4 sm:py-5">Harga</th>
                  <th className="px-6 sm:px-8 py-4 sm:py-5">Stok & Terjual</th>
                  <th className="px-6 sm:px-8 py-4 sm:py-5">Status</th>
                  <th className="px-6 sm:px-8 py-4 sm:py-5 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProducts.map((product) => (
                  <tr 
                    key={product.id} 
                    className="hover:bg-slate-50/60 transition-all group hover:shadow-[0_4px_15px_rgba(1,29,88,0.02)] relative z-10 hover:z-20"
                  >
                    
                    {/* Produk Info */}
                    <td className="px-6 sm:px-8 py-4 sm:py-5">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 text-slate-400 group-hover:bg-orange-50 group-hover:text-vibrant-orange group-hover:border-orange-200/80 group-hover:shadow-sm transition-all">
                          <ImageIcon size={20} />
                        </div>
                        <div>
                          <div className="font-bold text-navy text-xs sm:text-sm group-hover:text-vibrant-orange transition-colors">
                            {product.name}
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 uppercase tracking-wider font-semibold">
                            SKU: {product.id}
                          </div>
                        </div>
                      </div>
                    </td>
                    
                    {/* Kategori */}
                    <td className="px-6 sm:px-8 py-4 sm:py-5">
                      <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600">
                        <Tag size={13} className="text-slate-400" />
                        {product.category}
                      </div>
                    </td>
                    
                    {/* Harga */}
                    <td className="px-6 sm:px-8 py-4 sm:py-5 font-black text-xs sm:text-sm text-navy">
                      {product.price}
                    </td>
                    
                    {/* Stok */}
                    <td className="px-6 sm:px-8 py-4 sm:py-5">
                      <div className="flex flex-col gap-0.5">
                        <span className={`text-xs sm:text-sm font-bold ${
                          product.stock === 0 ? "text-rose-500" : 
                          product.stock < 10 ? "text-vibrant-orange" : "text-emerald-600"
                        }`}>
                          {product.stock} Tersedia
                        </span>
                        <span className="text-[10px] sm:text-[11px] font-semibold text-slate-400">
                          {product.sales} Terjual
                        </span>
                      </div>
                    </td>
                    
                    {/* Status */}
                    <td className="px-6 sm:px-8 py-4 sm:py-5">
                      <span className={`px-2.5 py-1 rounded-xl text-[10px] sm:text-[11px] font-black tracking-wide border inline-flex items-center gap-1.5 ${
                        product.status === "Aktif" ? "bg-emerald-50 text-emerald-600 border-emerald-200/80" :
                        product.status === "Draf" ? "bg-slate-100 text-slate-500 border-slate-200" :
                        "bg-rose-50 text-rose-600 border-rose-200/80"
                      }`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          product.status === "Aktif" ? "bg-emerald-500" :
                          product.status === "Draf" ? "bg-slate-400" : "bg-rose-500"
                        }`} />
                        {product.status}
                      </span>
                    </td>
                    
                    {/* Aksi */}
                    <td className="px-6 sm:px-8 py-4 sm:py-5 text-center">
                      <div className="flex items-center justify-center gap-1 sm:gap-2">
                        <button 
                          className="p-1.5 sm:p-2 text-slate-400 hover:text-vibrant-orange hover:bg-orange-50 rounded-xl transition-all" 
                          title="Edit Produk"
                        >
                          <Edit size={16} />
                        </button>
                        <button 
                          className="p-1.5 sm:p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all" 
                          title="Hapus Produk"
                        >
                          <Trash2 size={16} />
                        </button>
                        <button className="p-1.5 sm:p-2 text-slate-400 hover:text-navy hover:bg-slate-100 rounded-xl transition-all">
                          <MoreHorizontal size={16} />
                        </button>
                      </div>
                    </td>
                    
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* PAGINASI */}
          <div className="p-4 sm:p-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50/50">
            <p className="text-xs sm:text-sm font-semibold text-slate-500 text-center sm:text-left">
              Menampilkan {filteredProducts.length} dari {products.length} produk
            </p>
            <div className="flex items-center gap-2">
              <button className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-bold text-navy border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                Sebelumnya
              </button>
              <button className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-bold text-navy border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                Selanjutnya
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}