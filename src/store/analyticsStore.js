import { create } from "zustand";

import {
  getDwellTime,
  getFootfall,
  getOccupancy,
  getDemographics,
} from "../services/analyticsService";

export const useAnalyticsStore = create((set) => ({
  dwell: null,
  footfall: null,
  occupancy: null,
  demographics: null,

  loading: false,
  errors: {},

  fetchAnalytics: async (payload) => {
    set({ loading: true, errors: {} });

    const results = await Promise.allSettled([
      getDwellTime(payload),
      getFootfall(payload),
      getOccupancy(payload),
      getDemographics(payload),
    ]);

    const [dwell, footfall, occupancy, demographics] = results;

    set({
      dwell: dwell.status === "fulfilled" ? dwell.value.data : null,
      footfall: footfall.status === "fulfilled" ? footfall.value.data : null,
      occupancy: occupancy.status === "fulfilled" ? occupancy.value.data : null,
      demographics:
        demographics.status === "fulfilled" ? demographics.value.data : null,

      errors: {
        dwell: dwell.status === "rejected" ? "Dwell API failed" : null,
        footfall: footfall.status === "rejected" ? "Footfall API failed" : null,
        occupancy:
          occupancy.status === "rejected" ? "Occupancy API failed" : null,
        demographics:
          demographics.status === "rejected" ? "Demographics API failed" : null,
      },

      loading: false,
    });
  },
}));
