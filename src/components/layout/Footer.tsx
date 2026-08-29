import Link from "next/link";
import { Mail, MapPin, Phone, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-navy text-white overflow-hidden mt-auto border-t border-white/10">
      
      {/* Background Ambient Glow */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-vibrant-orange/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand & Deskripsi */}
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" className="inline-block text-3xl font-black tracking-tight text-white group">
              SULO<span className="text-transparent bg-clip-text bg-gradient-to-r from-vibrant-orange to-deep-orange group-hover:opacity-80 transition-opacity">.dev</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm font-medium">
              Platform e-commerce modern dengan pengalaman belanja super cepat, responsif, dan aman. Menghadirkan kualitas premium di setiap transaksinya.
            </p>
          </div>

          {/* Kategori Bantuan */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-bold mb-6 text-white tracking-wide">Bantuan & Layanan</h4>
            <ul className="space-y-4 text-sm font-medium text-white/60">
              <li>
                <Link href="#" className="hover:text-vibrant-orange hover:translate-x-1 inline-block transition-all duration-300">Cara Belanja</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-vibrant-orange hover:translate-x-1 inline-block transition-all duration-300">Informasi Pengiriman</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-vibrant-orange hover:translate-x-1 inline-block transition-all duration-300">Kebijakan Pengembalian</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-vibrant-orange hover:translate-x-1 inline-block transition-all duration-300">Pusat Resolusi</Link>
              </li>
            </ul>
          </div>

          {/* Kontak Kami */}
          <div className="lg:col-span-4">
            <h4 className="text-lg font-bold mb-6 text-white tracking-wide">Hubungi Kami</h4>
            <ul className="space-y-5 text-sm font-medium text-white/60">
              <li className="flex items-start gap-3">
                <div className="p-2 bg-white/5 rounded-lg text-vibrant-orange shrink-0">
                  <Phone size={16} />
                </div>
                <div className="pt-0.5">
                  <p className="text-white/40 text-xs mb-1">WhatsApp Customer Service</p>
                  <p className="text-white hover:text-vibrant-orange transition-colors cursor-pointer">+62 897 6480 386</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="p-2 bg-white/5 rounded-lg text-vibrant-orange shrink-0">
                  <Mail size={16} />
                </div>
                <div className="pt-0.5">
                  <p className="text-white/40 text-xs mb-1">Email Dukungan</p>
                  <p className="text-white hover:text-vibrant-orange transition-colors cursor-pointer">sulodev.hub@gmail.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="p-2 bg-white/5 rounded-lg text-vibrant-orange shrink-0">
                  <MapPin size={16} />
                </div>
                <div className="pt-0.5">
                  <p className="text-white/40 text-xs mb-1">Kantor Pusat</p>
                  <p className="text-white">Makassar, Sulawesi Selatan<br/>Indonesia</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-xs font-medium text-white/40 gap-4">
          <p>&copy; {currentYear} SULO.dev. Seluruh hak cipta dilindungi.</p>
          <p className="flex items-center gap-1.5">
           <Heart size={14} className="text-vibrant-orange animate-pulse" /> Dibuat Oleh SULO.dev
          </p>
        </div>
      </div>
    </footer>
  );
}