import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SULO.dev E-Commerce",
  description: "Platform belanja modern",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>
        {/* HANYA RENDER CHILDREN, JANGAN ADA NAVBAR ATAU FOOTER DI SINI */}
        {children}
      </body>
    </html>
  );
}