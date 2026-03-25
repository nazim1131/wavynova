import axiosClient from "./axiosClient";

export const subscriptionAPI = {
  getSubscription: () => {
    // Endpoint: GET /api/subscriptions
    return axiosClient.get("/subscriptions");
  },
};
