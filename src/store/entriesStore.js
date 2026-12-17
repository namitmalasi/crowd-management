import { create } from "zustand";
import { getEntryExit } from "../services/analyticsService";

export const useEntriesStore = create((set) => ({
  records: [],
  totalRecords: 0,
  totalPages: 0,
  pageNumber: 1,
  pageSize: 10,
  loading: false,
  error: null,

  fetchEntries: async (payload) => {
    set({ loading: true, error: null });

    try {
      const response = await getEntryExit(payload);
      const data = response.data;

      set({
        records: data.records || [],
        totalRecords: data.totalRecords || 0,
        totalPages: data.totalPages || 0,
        pageNumber: data.pageNumber || payload.pageNumber,
        pageSize: data.pageSize || payload.pageSize,
        loading: false,
      });
    } catch (error) {
      set({
        records: [],
        totalRecords: 0,
        totalPages: 0,
        loading: false,
        error:
          error.response?.data?.message || "Unable to load visitor records.",
      });
    }
  },
}));
