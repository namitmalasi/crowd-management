import api from "./api";

export const getDwellTime = async (payload) => {
  const response = await api.post("/analytics/dwell", payload);
  return response.data;
};

export const getFootfall = async (payload) => {
  const response = await api.post("/analytics/footfall", payload);
  return response.data;
};

export const getOccupancy = (payload) =>
  api.post("/analytics/occupancy", payload);

export const getDemographics = (payload) =>
  api.post("/analytics/demographics", payload);

export const getEntryExit = (payload) =>
  api.post("/analytics/entry-exit", payload);

// Sites APIs
export const getSites = () => api.get("/sites");

export const getSiteById = (siteId) =>
  api.get(`/sites/${encodeURIComponent(siteId)}`);
