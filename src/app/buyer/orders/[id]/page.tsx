"use client";

import React, { use } from "react";
import Link from "next/link";
import { ArrowLeft, Package, Truck, CheckCircle2, MapPin, Receipt, Download, CreditCard, ShieldCheck, Store, MessageSquare, ExternalLink, Box } from "lucide-react";

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const orderId = resolvedParams.id;

  const orderDetail = {
    id: orderId,
    date: "28 Agustus 2026, 14:30 WITA",
    status: "Dikirim",
    trackingNumber: "JT-MKS-9988776655",
    courier: "J&T Express - Reguler",
    paymentMethod: "Bank Transfer (Virtual Account BCA)",
    shippingAddress: {
      name: "Muhammad Reza",
      phone: "0812-XXXX-XXXX",
      label: "Rumah",
      address: "Jl. Perintis Kemerdekaan, Tamalanrea, Kec. Tamalanrea, Kota Makassar, Sulawesi Selatan 90245"
    },
    items: [
      { id: 1, name: "Kopi Hitam Tubruk Kiloan Robusta Asli", variant: "1 Kg - Giling Kasar", price: 85000, qty: 1, weight: "1.1 kg", store: "Kopi Daeng Makassar" },
      { id: 2, name: "Oli Mesin & Gardan Vario 160 Original AHM", variant: "Set Lengkap", price: 75000, qty: 1, weight: "1.0 kg", store: "Makassar Motor Parts" },
    ],
    summary: { 
      subtotal: 160000, 
      shipping: 25000, 
      insurance: 2000,
      handlingFee: 1000,
      discount: -15000, 
      total: 173000 
    },
    trackingLog: [
      { time: "28 Agt 2026, 08:30 WITA", desc: "Paket dibawa oleh kurir menuju alamat tujuan.", location: "Makassar (Tamalanrea)", active: true },
      { time: "27 Agt 2026, 21:15 WITA", desc: "Paket telah tiba di fasilitas sortir Drop Point Makassar.", location: "Makassar (Biringkanaya)", active: false },
      { time: "27 Agt 2026, 15:30 WITA", desc: "Paket telah diserahkan ke pihak ekspedisi J&T Express.", location: "Makassar (Panakkukang)", active: false },
      { time: "27 Agt 2026, 14:15 WITA", desc: "Pesanan sedang dikemas oleh penjual.", location: "-", active: false },
      { time: "27 Agt 2026, 10:15 WITA", desc: "Pembayaran berhasil diverifikasi.", location: "-", active: false },
    ]
  };

  return (
    <div className="w-full 2xl:max-w-[1920px] mx-auto px-4 md:px-8 lg:px-12 xl:px-16 2xl:px-20 space-y-6 md:space-y-8 xl:space-y-10 2xl:space-y-12 pb-20 animate-in slide-in-from-bottom-4 duration-500">
      
      {/* HEADER DETAIL PESANAN */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6 xl:pb-8 2xl:pb-10">
        <div className="flex items-center gap-5 xl:gap-6 2xl:gap-8">
          <Link href="/dashboard/orders" className="w-12 h-12 xl:w-14 xl:h-14 2xl:w-16 2xl:h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-navy hover:text-white transition-colors shrink-0 shadow-sm">
            <ArrowLeft size={22} className="xl:w-6 xl:h-6 2xl:w-7 2xl:h-7" />
          </Link>
          <div>
            <h1 className="text-3xl xl:text-4xl 2xl:text-5xl font-black text-navy tracking-tight">Detail Pesanan</h1>
            <div className="flex items-center gap-3 mt-1 xl:mt-2 2xl:mt-3 text-sm xl:text-base 2xl:text-lg">
              <span className="text-slate-500 font-medium">Invoice: <span className="text-navy font-bold">{orderDetail.id}</span></span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500">{orderDetail.date}</span>
            </div>
          </div>
        </div>
        <button className="bg-white border border-slate-200 text-navy font-bold py-3 px-6 xl:py-4 xl:px-8 2xl:py-5 2xl:px-10 rounded-xl xl:rounded-2xl 2xl:rounded-[1.5rem] text-sm xl:text-base 2xl:text-lg flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors shadow-sm">
          <Download size={18} className="xl:w-5 xl:h-5 2xl:w-6 2xl:h-6" /> Cetak Invoice
        </button>
      </div>

      {/* GRID KONTEN (Proporsi 9 : 3 pada layar ultrawide) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 2xl:gap-12">
        
        {/* KOLOM KIRI: Lacak Pengiriman & Produk (DIPERLEBAR) */}
        <div className="lg:col-span-8 2xl:col-span-9 space-y-6 lg:space-y-8 xl:space-y-10 2xl:space-y-12">
          
          {/* Section: Log Pengiriman */}
          <div className="bg-white border border-slate-200 rounded-3xl xl:rounded-[2rem] 2xl:rounded-[2.5rem] p-6 lg:p-8 xl:p-10 2xl:p-12 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 xl:mb-8 2xl:mb-10 pb-6 xl:pb-8 2xl:pb-10 border-b border-slate-100">
              <div>
                <h2 className="text-xl xl:text-2xl 2xl:text-3xl font-black text-navy flex items-center gap-2 2xl:gap-3">
                  <Truck size={24} className="text-vibrant-orange xl:w-7 xl:h-7 2xl:w-9 2xl:h-9"/> Lacak Pengiriman
                </h2>
                <p className="text-slate-500 text-sm xl:text-base 2xl:text-lg mt-1.5 2xl:mt-2">{orderDetail.courier}</p>
              </div>
              <div className="flex flex-col sm:items-end gap-1.5 2xl:gap-2">
                <p className="text-xs xl:text-sm 2xl:text-base text-slate-400 font-bold uppercase">Nomor Resi</p>
                <div className="flex items-center gap-2 2xl:gap-3">
                  <span className="text-base xl:text-xl 2xl:text-2xl font-black text-navy">{orderDetail.trackingNumber}</span>
                  <button className="text-blue-500 hover:text-blue-700 p-1"><ExternalLink size={18} className="xl:w-5 xl:h-5 2xl:w-6 2xl:h-6"/></button>
                </div>
              </div>
            </div>

            <div className="space-y-6 xl:space-y-8 2xl:space-y-10">
              {orderDetail.trackingLog.map((log, index) => (
                <div key={index} className="flex gap-4 xl:gap-6 2xl:gap-8 relative">
                  {index !== orderDetail.trackingLog.length - 1 && (
                    <div className="absolute left-3 xl:left-3.5 2xl:left-4 top-8 2xl:top-10 bottom-[-24px] xl:bottom-[-32px] 2xl:bottom-[-40px] w-0.5 xl:w-1 bg-slate-100"></div>
                  )}
                  <div className={`w-6 h-6 xl:w-8 xl:h-8 2xl:w-10 2xl:h-10 rounded-full flex items-center justify-center z-10 shrink-0 mt-1 xl:mt-0 border-4 2xl:border-[5px] border-white ${
                    log.active ? "bg-vibrant-orange text-white shadow-md ring-4 ring-orange-50" : "bg-slate-200"
                  }`}>
                    {log.active && <div className="w-2 h-2 xl:w-3 xl:h-3 2xl:w-4 2xl:h-4 bg-white rounded-full"></div>}
                  </div>
                  <div>
                    <p className={`font-bold text-base xl:text-lg 2xl:text-xl ${log.active ? "text-navy" : "text-slate-600"}`}>{log.desc}</p>
                    <div className="flex items-center gap-2 2xl:gap-3 mt-1 xl:mt-2 2xl:mt-3 text-sm xl:text-base 2xl:text-lg text-slate-500">
                      <span>{log.time}</span>
                      {log.location !== "-" && (
                        <>
                          <span className="text-slate-300">•</span>
                          <span>{log.location}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Daftar Produk */}
          <div className="bg-white border border-slate-200 rounded-3xl xl:rounded-[2rem] 2xl:rounded-[2.5rem] p-6 lg:p-8 xl:p-10 2xl:p-12 shadow-sm">
            <h2 className="text-xl xl:text-2xl 2xl:text-3xl font-black text-navy mb-6 xl:mb-8 2xl:mb-10 pb-4 xl:pb-6 2xl:pb-8 border-b border-slate-100">Daftar Produk</h2>
            <div className="space-y-6 xl:space-y-8 2xl:space-y-10">
              {orderDetail.items.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-start gap-5 xl:gap-8 2xl:gap-10">
                  <div className="w-24 h-24 xl:w-32 xl:h-32 2xl:w-40 2xl:h-40 rounded-2xl 2xl:rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 shadow-inner">
                    <Box size={36} className="text-slate-300 xl:w-12 xl:h-12 2xl:w-16 2xl:h-16" />
                  </div>
                  <div className="flex-1 w-full">
                    <div className="flex justify-between items-start mb-1 xl:mb-2 2xl:mb-3">
                      <div className="flex items-center gap-2 2xl:gap-3">
                        <Store size={14} className="text-slate-400 xl:w-5 xl:h-5 2xl:w-6 2xl:h-6" />
                        <span className="text-xs xl:text-sm 2xl:text-base font-bold text-slate-500 uppercase tracking-wider">{item.store}</span>
                      </div>
                    </div>
                    <h3 className="font-bold text-navy text-lg xl:text-xl 2xl:text-2xl leading-tight mb-2 xl:mb-3 2xl:mb-4">{item.name}</h3>
                    
                    <div className="flex flex-wrap items-center gap-x-4 2xl:gap-x-6 gap-y-2 text-sm xl:text-base 2xl:text-lg text-slate-500 font-medium mb-4 xl:mb-6 2xl:mb-8">
                      <span className="bg-slate-100 px-2.5 py-1.5 xl:px-3 xl:py-2 2xl:px-4 2xl:py-2.5 rounded-lg text-xs xl:text-sm 2xl:text-base border border-slate-200">{item.variant}</span>
                      <span>Qty: {item.qty}</span>
                      <span className="text-slate-300">•</span>
                      <span>Berat: {item.weight}</span>
                    </div>
                    
                    <div className="flex items-center justify-between mt-auto">
                      <p className="font-black text-vibrant-orange text-xl xl:text-2xl 2xl:text-3xl">Rp {item.price.toLocaleString("id-ID")}</p>
                      <div className="flex gap-2">
                        <button className="text-navy text-sm xl:text-base 2xl:text-lg font-bold border border-slate-200 px-4 py-2 xl:px-6 xl:py-3 2xl:px-8 2xl:py-4 rounded-xl 2xl:rounded-2xl hover:bg-slate-50 transition-colors">
                          Beli Lagi
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* KOLOM KANAN: Rincian Info (DIBUAT LEBIH KOMPAK & PROPORSIONAL) */}
        <div className="lg:col-span-4 2xl:col-span-3 space-y-6 lg:space-y-8 xl:space-y-10 2xl:space-y-12">
          
          <div className="bg-white border border-slate-200 rounded-3xl xl:rounded-[2rem] 2xl:rounded-[2.5rem] p-6 lg:p-8 xl:p-10 2xl:p-12 shadow-sm">
            <h2 className="text-lg xl:text-xl 2xl:text-2xl font-black text-navy mb-5 xl:mb-6 2xl:mb-8 flex items-center gap-2 2xl:gap-3">
              <MapPin size={22} className="text-slate-400 2xl:w-7 2xl:h-7" /> Info Pengiriman
            </h2>
            <div className="space-y-5 xl:space-y-6 2xl:space-y-8">
              <div>
                <p className="text-xs xl:text-sm 2xl:text-base text-slate-400 font-bold uppercase tracking-wider mb-1.5 xl:mb-2 2xl:mb-3">Penerima</p>
                <div className="flex items-center gap-2 2xl:gap-3">
                  <p className="text-base xl:text-lg 2xl:text-xl font-bold text-navy">{orderDetail.shippingAddress.name}</p>
                  <span className="bg-slate-100 text-slate-600 text-[10px] xl:text-xs 2xl:text-sm px-2 py-0.5 xl:px-3 xl:py-1 2xl:px-4 2xl:py-1.5 rounded-full font-bold">{orderDetail.shippingAddress.label}</span>
                </div>
                <p className="text-sm xl:text-base 2xl:text-lg text-slate-500 font-medium mt-1 2xl:mt-2">{orderDetail.shippingAddress.phone}</p>
              </div>
              <div className="pt-4 xl:pt-6 2xl:pt-8 border-t border-slate-100">
                <p className="text-xs xl:text-sm 2xl:text-base text-slate-400 font-bold uppercase tracking-wider mb-1.5 xl:mb-2 2xl:mb-3">Alamat Lengkap</p>
                <p className="text-sm xl:text-base 2xl:text-lg text-slate-600 font-medium leading-relaxed">
                  {orderDetail.shippingAddress.address}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl xl:rounded-[2rem] 2xl:rounded-[2.5rem] p-6 lg:p-8 xl:p-10 2xl:p-12 shadow-sm">
            <h2 className="text-lg xl:text-xl 2xl:text-2xl font-black text-navy mb-6 xl:mb-8 2xl:mb-10">Rincian Pembayaran</h2>
            
            <div className="mb-6 xl:mb-8 2xl:mb-10 pb-6 xl:pb-8 2xl:pb-10 border-b border-slate-200">
              <p className="text-xs xl:text-sm 2xl:text-base text-slate-400 font-bold uppercase tracking-wider mb-3 xl:mb-4 2xl:mb-5">Metode Pembayaran</p>
              <div className="flex items-center gap-3 2xl:gap-4 bg-white p-3 xl:p-4 2xl:p-5 rounded-xl xl:rounded-2xl 2xl:rounded-3xl border border-slate-200">
                <div className="w-10 h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-lg xl:rounded-xl 2xl:rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                  <CreditCard size={20} className="text-blue-600 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7" />
                </div>
                <p className="text-sm xl:text-base 2xl:text-lg font-bold text-navy leading-tight">{orderDetail.paymentMethod}</p>
              </div>
            </div>

            <div className="space-y-4 xl:space-y-5 2xl:space-y-6 text-sm xl:text-base 2xl:text-lg">
              <div className="flex justify-between text-slate-500 font-medium">
                <span>Total Harga ({orderDetail.items.length} Brg)</span>
                <span className="text-navy">Rp {orderDetail.summary.subtotal.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-medium">
                <span>Ongkos Kirim</span>
                <span className="text-navy">Rp {orderDetail.summary.shipping.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-medium">
                <span className="flex items-center gap-1.5 2xl:gap-2"><ShieldCheck size={16} className="2xl:w-5 2xl:h-5"/> Asuransi</span>
                <span className="text-navy">Rp {orderDetail.summary.insurance.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-medium">
                <span>Biaya Admin</span>
                <span className="text-navy">Rp {orderDetail.summary.handlingFee.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-emerald-500 font-bold">
                <span>Diskon Promo</span>
                <span>- Rp {Math.abs(orderDetail.summary.discount).toLocaleString("id-ID")}</span>
              </div>
              
              <div className="pt-5 xl:pt-6 2xl:pt-8 mt-3 xl:mt-4 2xl:mt-6 border-t border-slate-200 flex flex-col xl:flex-row justify-between xl:items-center gap-2 bg-white p-4 xl:p-6 2xl:p-8 rounded-2xl xl:rounded-3xl 2xl:rounded-[2rem] border">
                <span className="font-black text-navy text-base xl:text-lg 2xl:text-xl">Total Belanja</span>
                <span className="text-xl xl:text-2xl 2xl:text-3xl font-black text-vibrant-orange">Rp {orderDetail.summary.total.toLocaleString("id-ID")}</span>
              </div>
            </div>
          </div>

          <button className="w-full bg-white border border-slate-200 text-navy font-bold py-4 px-6 xl:py-5 xl:px-8 2xl:py-6 2xl:px-10 rounded-2xl xl:rounded-[1.5rem] 2xl:rounded-[2rem] text-sm xl:text-base 2xl:text-lg flex items-center justify-center gap-2 2xl:gap-3 hover:bg-slate-50 transition-colors shadow-sm">
            <MessageSquare size={20} className="xl:w-6 xl:h-6 2xl:w-7 2xl:h-7" /> Hubungi Bantuan SULO
          </button>
        </div>

      </div>
    </div>
  );
}