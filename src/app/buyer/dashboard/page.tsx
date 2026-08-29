import Link from "next/link";
import { 
  Package, 
  Wallet, 
  Star, 
  ArrowRight, 
  Truck, 
  MapPin, 
  CheckCircle2, 
  User,
  Heart,
  Bell,
  Ticket,
  Gamepad2,
  Coffee,
  GraduationCap,
  Wrench
} from "lucide-react";

export default function DashboardOverviewPage() {
  // Data Statistik
  const stats = [
    { title: "Total Pengeluaran", value: "Rp 3.450.000", trend: "+12.5% bulan ini", icon: <Wallet size={24} />, color: "text-emerald-600", bg: "bg-emerald-50" },
    { title: "Pesanan Aktif", value: "2 Paket", trend: "Sedang dalam perjalanan", icon: <Truck size={24} />, color: "text-blue-600", bg: "bg-blue-50" },
    { title: "Voucher Tersedia", value: "4 Kupon", trend: "2 kedaluwarsa minggu ini", icon: <Ticket size={24} />, color: "text-rose-500", bg: "bg-rose-50" },
    { title: "Poin SULO", value: "1.250", trend: "Bisa ditukar Rp 12.500", icon: <Star size={24} />, color: "text-amber-500", bg: "bg-amber-50" },
  ];

  // Riwayat Pesanan
  const recentOrders = [
    { id: "INV-2026-8899X", date: "28 Agt 2026", total: 185000, status: "Dikirim", items: "Biji Kopi Hitam Kiloan Robusta (1kg)", icon: <Coffee size={16} /> },
    { id: "INV-2026-7788Y", date: "25 Agt 2026", total: 320000, status: "Dikemas", items: "Kemeja Putih Lengan Panjang", icon: <GraduationCap size={16} /> },
    { id: "INV-2026-6677Z", date: "10 Agt 2026", total: 155000, status: "Selesai", items: "Oli Mesin Vario 160 & Gardan Set", icon: <Wrench size={16} /> },
    { id: "INV-2026-5544W", date: "02 Agt 2026", total: 75000, status: "Selesai", items: "Voucher Diamond MLBB", icon: <Gamepad2 size={16} /> },
  ];

  // Kategori Pengeluaran
  const spendingCategories = [
    { name: "Fashion & Pakaian", amount: 1500000, percentage: 45, color: "bg-indigo-500" },
    { name: "Kebutuhan Pokok & Makanan", amount: 850000, percentage: 25, color: "bg-emerald-500" },
    { name: "Otomotif & Transportasi", amount: 600000, percentage: 17, color: "bg-vibrant-orange" },
    { name: "Hiburan & Gaming", amount: 500000, percentage: 13, color: "bg-sky-500" },
  ];

  return (
    <div className="w-full space-y-6 md:space-y-8 pb-10">
      
      {/* Profil Header */}
      <div className="w-full bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-gradient-to-bl from-vibrant-orange/5 to-transparent rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
        
        <div className="flex items-center gap-5 relative z-10">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-tr from-vibrant-orange to-deep-orange p-1 shadow-lg shadow-orange-500/20 shrink-0">
            <div className="w-full h-full bg-white rounded-xl flex items-center justify-center text-vibrant-orange">
              <User size={32} />
            </div>
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold mb-2">
              <Star size={12} className="fill-amber-500 text-amber-500" /> Member Gold
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-navy tracking-tight">Halo, Muhammad Reza 👋</h1>
            <p className="text-slate-500 font-medium mt-1">Cek status pesanan, simpan produk impian, dan pantau pengeluaranmu.</p>
          </div>
        </div>

        <Link href="/products" className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-navy text-white px-8 py-3.5 rounded-xl font-bold hover:bg-navy/90 hover:shadow-lg hover:-translate-y-0.5 transition-all whitespace-nowrap relative z-10">
          Belanja Sekarang <ArrowRight size={18} />
        </Link>
      </div>

      {/* Grid Statistik */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                {stat.icon}
              </div>
            </div>
            <div>
              <p className="text-slate-500 text-sm font-bold">{stat.title}</p>
              <p className="text-2xl md:text-3xl font-black text-navy mt-1 tracking-tight">{stat.value}</p>
              <p className="text-xs text-slate-400 font-medium mt-2">{stat.trend}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Layout Konten 70/30 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
        
        {/* Kolom Kiri (Riwayat & Grafik) */}
        <div className="xl:col-span-2 space-y-6 md:space-y-8">
          
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-navy">Riwayat Transaksi</h2>
                <p className="text-slate-500 text-sm mt-0.5">Daftar belanjaan terakhir Anda.</p>
              </div>
              <Link href="/dashboard/orders" className="text-sm font-bold text-vibrant-orange hover:text-deep-orange flex items-center gap-1 bg-orange-50 px-4 py-2 rounded-lg transition-colors">
                Lihat Semua
              </Link>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50/50 text-slate-500 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 font-bold">Detail Produk</th>
                    <th className="px-6 py-4 font-bold">Tanggal</th>
                    <th className="px-6 py-4 font-bold">Total</th>
                    <th className="px-6 py-4 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/50 transition-colors group cursor-pointer">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                          {order.icon}
                        </div>
                        <div>
                          <p className="font-bold text-navy truncate max-w-[200px] sm:max-w-[300px]">{order.items}</p>
                          <p className="text-slate-400 text-xs mt-0.5">{order.id}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-500">{order.date}</td>
                      <td className="px-6 py-4 font-black text-navy">Rp {order.total.toLocaleString("id-ID")}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold ${
                          order.status === "Selesai" ? "bg-emerald-50 text-emerald-600" 
                          : order.status === "Dikemas" ? "bg-amber-50 text-amber-600" 
                          : "bg-blue-50 text-blue-600"
                        }`}>
                          {order.status === "Selesai" ? <CheckCircle2 size={14} /> : order.status === "Dikemas" ? <Package size={14} /> : <Truck size={14} />}
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-black text-navy mb-1">Analisis Pengeluaran</h2>
            <p className="text-slate-500 text-sm mb-6">Distribusi belanja Anda sepanjang tahun 2026.</p>
            
            <div className="space-y-5">
              {spendingCategories.map((cat, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm font-bold text-navy mb-2">
                    <span>{cat.name}</span>
                    <span>Rp {cat.amount.toLocaleString("id-ID")}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                    <div className={`${cat.color} h-2.5 rounded-full`} style={{ width: `${cat.percentage}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Kolom Kanan (Tracking, Wishlist, Promo) */}
        <div className="space-y-6 md:space-y-8">
          
          <div className="bg-navy rounded-2xl p-6 shadow-lg text-white relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex items-center justify-between mb-6 relative z-10">
              <h2 className="text-lg font-bold">Status Pengiriman</h2>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <MapPin size={16} />
              </div>
            </div>

            <div className="space-y-5 relative z-10">
              <div className="relative pl-6 border-l-2 border-white/20 pb-5">
                <div className="absolute w-3 h-3 bg-vibrant-orange rounded-full -left-[7px] top-1 ring-4 ring-navy"></div>
                <p className="text-sm font-bold text-white">Paket Tiba di Hub Makassar</p>
                <p className="text-xs text-white/60 mt-1">Hari ini, 08:30 WITA</p>
              </div>
              <div className="relative pl-6 border-l-2 border-white/20 pb-5">
                <div className="absolute w-3 h-3 bg-white/40 rounded-full -left-[7px] top-1"></div>
                <p className="text-sm font-medium text-white/80">Pesanan Diproses</p>
                <p className="text-xs text-white/60 mt-1">27 Agt 2026, 14:15 WITA</p>
              </div>
              <div className="relative pl-6">
                <div className="absolute w-3 h-3 bg-white/40 rounded-full -left-[7px] top-1"></div>
                <p className="text-sm font-medium text-white/80">Pembayaran Berhasil</p>
                <p className="text-xs text-white/60 mt-1">27 Agt 2026, 10:05 WITA</p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-black text-navy flex items-center gap-2">
                <Heart size={20} className="text-rose-500 fill-rose-500/20" /> Tersimpan
              </h2>
              <span className="text-xs font-bold text-vibrant-orange hover:underline cursor-pointer">Semua</span>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-slate-100 rounded-xl shrink-0 flex items-center justify-center">
                  <Package size={20} className="text-slate-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-navy line-clamp-1">Jaket Motor Windproof</p>
                  <p className="text-xs text-slate-500 mt-0.5">Otomotif</p>
                  <p className="text-sm font-black text-vibrant-orange mt-1">Rp 250.000</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-slate-100 rounded-xl shrink-0 flex items-center justify-center">
                  <Package size={20} className="text-slate-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-navy line-clamp-1">Tempe Goreng Instan</p>
                  <p className="text-xs text-slate-500 mt-0.5">Makanan</p>
                  <p className="text-sm font-black text-vibrant-orange mt-1">Rp 15.000</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-vibrant-orange/20 text-vibrant-orange flex items-center justify-center shrink-0">
                <Bell size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-navy">Promo Wisuda!</p>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Gunakan kode voucher <span className="font-bold text-vibrant-orange">SULO-WISUDA</span> untuk diskon 20% khusus kemeja dan pakaian formal.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}