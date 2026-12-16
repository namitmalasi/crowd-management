import { create } from "zustand";
import { getSites } from "../services/analyticsService";

export const useSiteStore = create((set) => ({
  sites: [],
  selectedSite: null,
  loading: false,
  error: null,

  fetchSites: async () => {
    set({ loading: true, error: null });

    try {
      const response = await getSites();
      const sites = response.data;

      set({
        sites,
        selectedSite: sites.length > 0 ? sites[0] : null,
        loading: false,
      });
    } catch (error) {
      set({
        loading: false,
        error:
          error.response?.data?.message ||
          "Unable to load sites. Please try again.",
      });
    }
  },

  selectSite: (siteId) => {
    set((state) => ({
      selectedSite: state.sites.find((site) => site.siteId === siteId) || null,
    }));
  },
}));
