import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

// Impor komponen yang baru saja dibuat
import Navbar from "@/components/layout/Navbar";
import CartDrawer from "@/components/cart/CartDrawer";

const plusJakartaSans = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "E-Commerce Template | UMKM & Retail",
  description: "Prototype toko online modern dan cepat",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${plusJakartaSans.className} bg-gray-50 text-navy min-h-screen flex flex-col`}>
        
        {/* Navigasi Global */}
        <Navbar />
        
        {/* Konten Utama */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Drawer Keranjang Global */}
        <CartDrawer />

        {/* Toaster Notification */}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}