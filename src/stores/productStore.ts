import { create } from 'zustand';
import { fetchProducts } from '../api/products';
import type { Product } from '../types/product';

type ProductStore = {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  loadProducts: () => Promise<void>;
};

export const useProductStore = create<ProductStore>()((set) => ({
  products: [],
  isLoading: false,
  error: null,
  loadProducts: async () => {
    try {
      set({
        isLoading: true,
        error: null,
      });
      const result = await fetchProducts();
      set({ products: result });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'An unexpected error occurred' });
    } finally {
      set({ isLoading: false });
    }
  },
}));
