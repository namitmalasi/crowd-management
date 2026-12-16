import api from "./api";

export const getDwellTime = async (payload) => {
  const response = await api.post("/analytics/dwell", payload);
  return response.data;
};

export const getFootfall = async (payload) => {
  const response = await api.post("/analytics/footfall", payload);
  return response.data;
};

// Sites APIs
export const getSites = () => api.get("/sites");

export const getSiteById = (siteId) =>
  api.get(`/sites/${encodeURIComponent(siteId)}`);
