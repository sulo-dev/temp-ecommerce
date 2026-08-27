import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy text-white mt-auto">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">SULO<span className="text-deep-orange">.dev</span> E-Commerce</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Platform purwarupa e-commerce modern dengan pengalaman belanja super cepat, responsif, dan aman.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Kategori Bantuan</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="#" className="hover:text-vibrant-orange transition">Cara Belanja</Link></li>
              <li><Link href="#" className="hover:text-vibrant-orange transition">Pengiriman</Link></li>
              <li><Link href="#" className="hover:text-vibrant-orange transition">Pengembalian Dana</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Kontak Kami</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>WhatsApp: +62 812 3456 7890</li>
              <li>Email: hello@sulo.dev</li>
              <li>Makassar, Sulawesi Selatan</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} SULO.dev. Hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}