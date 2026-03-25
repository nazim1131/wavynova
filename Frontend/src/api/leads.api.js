import axiosClient from "./axiosClient";

export const leadsAPI = {
  // Capture lead from public profile page
  create: (leadData) => {
    return axiosClient.post("/leads", leadData);
  },

  // Fetch leads for dashboard owner
  getAll: (config = {}) => {
    return axiosClient.get("/leads", config);
  },
};
