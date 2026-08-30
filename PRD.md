# Product Requirements Document (PRD): E-Commerce Template & Prototype (UMKM & Retail)

## 1. Ringkasan Eksekutif (Executive Summary)
Template E-Commerce ini dirancang sebagai purwarupa berkinerja tinggi untuk mendemonstrasikan pengalaman belanja *online* yang mulus di berbagai perangkat. Proyek ini berfokus sepenuhnya pada *Front-End* menggunakan **Next.js App Router** dan **TypeScript** untuk memastikan struktur kode yang aman secara tipe (*type-safe*), terorganisir dengan baik, dan memanfaatkan fitur *Server/Client Components* secara optimal tanpa *backend* sungguhan di tahap awal.

## 2. Tujuan Utama (Key Objectives)
* **Wow-Factor Klien:** Menunjukkan transisi halaman instan, *loading* gambar optimal, dan alur belanja (*end-to-end*) yang intuitif.
* **Showcase Teknologi Next.js App Router:** Menonjolkan performa tinggi, struktur rute berbasis direktori modern (`app/`), dan penggunaan *Dynamic Routes* (`[slug]`) yang *SEO-friendly*.
* **Simulasi Fungsionalitas Penuh:** Memastikan fitur keranjang, pencarian, filter, riwayat pesanan, *toast feedback*, dan *checkout* berjalan interaktif di sisi klien menggunakan *TypeScript Interfaces*.

## 3. Identitas Visual & Desain Sistem (Brand Guidelines)

### A. Tipografi
* **Font Keluarga:** **Plus Jakarta Sans** digunakan secara menyeluruh di seluruh halaman.
* **Implementasi:** Diimpor melalui `next/font/google` di dalam *Root Layout* (`app/layout.tsx`) untuk performa pemuatan teks optimal.

### B. Palet Warna Utama (Color Palette)
Warna-warna ini didefinisikan ke dalam file konfigurasi `tailwind.config.ts`:
* **Navy Blue (`#011D58`)**: Warna primer dominan untuk teks utama, latar belakang *header/footer*, atau komponen profesional.
* **Deep Orange (`#FA4D09`)**: Warna aksen kuat untuk tombol aksi penting atau *badge* promo utama.
* **Vibrant Orange (`#FC7A0B`)**: Warna sekunder/pendukung untuk elemen interaktif.
* **Bright Amber (`#FF9F03`)**: Warna sorotan (*highlight*) untuk rating bintang, ikon diskon, atau tombol *Call to Action* (CTA).

## 4. Detail Ruang Lingkup Halaman & Interaksi (Page Details)

### A. Halaman Utama (`app/page.tsx`)
* **Navbar / Header:** Logo *brand* (Plus Jakarta Sans), menu navigasi utama, kolom pencarian cepat, dan ikon keranjang belanja lengkap dengan *badge* jumlah item (*Client Component*).
* **Hero Section:** Banner promosi utama dengan teks ajakan (*Call to Action* / CTA) menggunakan warna aksen `#FA4D09` dan tombol interaktif.
* **Kategori Unggulan (Category Grid):** Kartu/ikon kategori produk yang langsung memfilter katalog saat diklik (`router.push('/products?cat=...')`).
* **Produk Pilihan (Featured/Best Seller):** *Grid* produk unggulan dengan informasi nama, harga, diskon, dan rating bintang (`#FF9F03`).
* **Footer:** Informasi kontak, tautan sosial media, dan hak cipta berlatar belakang `#011D58`.

### B. Halaman Katalog Produk (`app/products/page.tsx`)
* **Sidebar / Filter Panel:** Filter berdasarkan kategori, rentang harga, dan opsi pengurutan (*sorting*: Termurah, Termahal, Terbaru).
* **Grid Produk & Live Search:** Hasil produk disaring secara *real-time* di sisi klien menggunakan React `useState` berdasarkan parameter URL.

### C. Halaman Detail Produk (`app/products/[slug]/page.tsx`)
* **Dynamic Route:** Menggunakan fungsi `generateStaticParams` atau pencarian berdasarkan `params.slug` dari `products.json`.
* **Galeri Gambar & Panel Kontrol Interaktif:**
  * Pemilih ukuran (`size`) dan warna (`color`) dengan validasi *TypeScript type*.
  * Penghitung kuantitas (`quantity` counter).
  * Tombol "Tambah ke Keranjang" yang memicu *Zustand action* dan memunculkan *Toast Notification*.
* **Tab Informasi:** Penjelasan detail produk, panduan ukuran, dan ulasan pembeli fiktif.

### D. Keranjang Belanja (`components/cart/CartDrawer.tsx`)
* Panel geser (*slide-over*) berbasis *Client Component*.
* Menampilkan daftar item, varian, subtotal, tombol ubah kuantitas, dan hapus item.
* **Empty State Keranjang:** Jika kosong, menampilkan ilustrasi ramah dengan teks *"Keranjang belanjamu masih kosong, yuk cari produk favoritmu!"* dan tombol pintas kembali ke katalog.

### E. Halaman Checkout (`app/checkout/page.tsx`)
* Formulir data pengiriman (Nama, No. WhatsApp, Alamat Lengkap, Catatan) dengan validasi tipe data form.
* Simulasi pilihan jasa ekspedisi pengiriman (Reguler, Express, dll.).
* Ringkasan biaya total dan tombol "Buat Pesanan".

### F. Halaman Pesanan Berhasil & Simulated Payment Gateway (`app/checkout/success/page.tsx`)
* **Konfirmasi Visual:** Pesanan sukses dengan nomor pesanan fiktif (misal: `#INV-2026-XXXX`).
* **Simulasi Pembayaran Lokal:** Menyediakan opsi simulasi pembayaran populer di Indonesia (QRIS, Transfer Bank BCA/Mandiri dengan Nomor Virtual Account acak).
* Otomatis menyimpan data pesanan ke dalam *Local Storage* agar terhubung ke *User Dashboard*.

### G. Halaman Akun Pengguna / User Dashboard (`app/dashboard/page.tsx`)
* Menggunakan sistem *Tab Navigation*:
  * **Tab 1: Riwayat Pesanan (My Orders):** Menampilkan daftar transaksi masa lalu dari *Local Storage*, status pesanan, dan detail produk. Dilengkapi *Empty State Riwayat* jika belum pernah belanja.
  * **Tab 2: Profil Saya (Account Details):** Informasi data diri dan form ubah profil sederhana.
  * **Tab 3: Alamat Tersimpan:** Daftar alamat pengiriman favorit.

---

## 5. Standar Responsivitas & Optimalisasi Perangkat (*Mobile-First*)
Menggunakan sistem *utility classes* **Tailwind CSS** dengan *breakpoint* spesifik:
* **Mobile S - M (320px - 425px):**
  * Padding minimal, teks disesuaikan agar tidak terpotong.
  * *Grid* produk diatur 2 kolom dengan rasio gambar 1:1.
  * Tombol aksi utama menggunakan tipe *sticky bottom bar* agar mudah dijangkau ibu jari.
  * Area sentuh tombol minimal berukuran `44x44px`.
* **Tablet (768px):** Transisi *grid* produk menjadi 3 kolom; filter kategori diubah menjadi model geser/lipat (*collapsible drawer*).
* **Desktop (1024px+):** Tampilan penuh 4 kolom produk dan *Cart Drawer* muncul sebagai panel geser di sisi kanan layar.

---

## 6. Non-Functional Requirements & Performance (`TypeScript` & `Next.js`)
* **Type Safety:** Seluruh data produk, keranjang, dan pesanan wajib didefinisikan menggunakan *interface* atau *type alias* di `src/types/index.ts` untuk menghindari *runtime error*.
* **Toast & Skeleton UI:** Memanfaatkan pustaka komponen ringan (seperti *Sonner* atau *React Hot Toast*) untuk *feedback* interaksi, serta *Skeleton Loaders* saat transisi komponen.
* **Image Optimization:** Wajib menggunakan komponen bawaan `<Image/>` dari `next/image` untuk performa *loading* gambar produk yang optimal.
* **Persistensi State:** Menggunakan *middleware* `persist` dari **Zustand** agar data keranjang dan riwayat pesanan tersimpan otomatis di *Local Storage*.

## 7. Struktur Direktori Proyek (Next.js App Router & TypeScript)
Struktur folder dirancang menggunakan pola **App Router** standar industri:

```text
src/
 ┣ app/
 ┃ ┣ cart/                  # Halaman / Drawer Keranjang
 ┃ ┣ checkout/              # Halaman Checkout & Payment Gateway
 ┃ ┣ dashboard/             # Halaman Akun Pengguna / User Portal (Tabs: Riwayat, Profil, Alamat)
 ┃ ┣ products/
 ┃ ┃ ┣ page.tsx             # Halaman Katalog Produk (PLP)
 ┃ ┃ ┗ [slug]/
 ┃ ┃   ┗ page.tsx           # Halaman Detail Produk Dinamis (PDP)
 ┃ ┣ layout.tsx             # Root Layout (Provider Font & Global Styles)
 ┃ ┗ page.tsx               # Halaman Utama (Homepage)
 ┣ components/
 ┃ ┣ ui/                    # Komponen atomic (Button, Card, Modal, Toast)
 ┃ ┣ layout/                # Navbar, Footer, Mobile Sticky Bottom Bar
 ┃ ┗ cart/                  # Cart Drawer Components
 ┣ data/
 ┃ ┣ categories.json        # Mock Data Kategori
 ┃ ┗ products.json          # Mock Data Produk
 ┣ types/
 ┃ ┗ index.ts               # Definisi TypeScript Interfaces (Product, CartItem, Order, dll.)
 ┗ store/
   ┗ useCartStore.ts        # Zustand State Management + Local Storage persistence