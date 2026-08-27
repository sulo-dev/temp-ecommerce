import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem } from '@/types';

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => void; // Kita akan jadikan getter atau diselesaikan di komponen
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      // Fungsi untuk menambah barang ke keranjang
      addItem: (newItem) => {
        set((state) => {
          // Cek apakah barang dengan ID, warna, dan ukuran yang sama sudah ada di keranjang
          const existingItemIndex = state.items.findIndex(
            (item) => item.cartItemId === newItem.cartItemId
          );

          if (existingItemIndex >= 0) {
            // Jika sudah ada, tambahkan saja kuantitasnya
            const updatedItems = [...state.items];
            updatedItems[existingItemIndex].quantity += newItem.quantity;
            return { items: updatedItems };
          }

          // Jika belum ada, masukkan sebagai barang baru
          return { items: [...state.items, newItem] };
        });
      },

      // Fungsi untuk menghapus barang dari keranjang
      removeItem: (cartItemId) => {
        set((state) => ({
          items: state.items.filter((item) => item.cartItemId !== cartItemId),
        }));
      },

      // Fungsi untuk mengubah jumlah (kuantitas) barang
      updateQuantity: (cartItemId, quantity) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.cartItemId === cartItemId
              ? { ...item, quantity: Math.max(1, quantity) } // minimal 1
              : item
          ),
        }));
      },

      // Fungsi untuk mengosongkan keranjang (biasanya dipanggil setelah sukses checkout)
      clearCart: () => {
        set({ items: [] });
      },

      // Opsional: Jika butuh dipanggil di dalam store, meski lebih baik dihitung di komponen
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: 'ecommerce-cart-storage', // Nama key yang akan tersimpan di Local Storage
    }
  )
);