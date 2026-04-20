
import { create } from "zustand";
import { api } from "../api/axios";

export const useProductStore = create((set, get) => ({
  products: [],
  loading: false,
  error: null,
  page: 0,
  limit: 12,
  sort: "",

  fetchProducts: async () => {
    set({ loading: true });

    try {
      const { page, limit } = get();

      const skip = page * limit;

      const res = await api.get(
        `/products?limit=100`
      );

      let data = res.data.products;

      set({ products: data, loading: false });
    } catch (err) {
      set({ error: "Xatolik yuz berdi", loading: false });
    }
  },

  nextPage: () => set((s) => ({ page: s.page + 1 })),
  prevPage: () => set((s) => ({ page: Math.max(0, s.page - 1) })),

  setSort: (value) => set({ sort: value }),
}));