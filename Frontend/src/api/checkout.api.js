import axiosClient from "./axiosClient";

export const checkoutAPI = {
  createOrder: (checkoutData) => {
    // Endpoint: POST /api/payments
    return axiosClient.post("/payments", checkoutData);
  },
};
