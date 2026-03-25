import axiosClient from "./axiosClient";

export const cardsAPI = {
  createOrder: (orderData) => {
    // Endpoint: POST /api/card-orders
    return axiosClient.post("/card-orders", orderData);
  },
  getOrders: () => {
    // Endpoint: GET /api/card-orders
    return axiosClient.get("/card-orders");
  },
};
