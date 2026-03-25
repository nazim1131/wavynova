import axiosClient from "./axiosClient";

export const profileAPI = {
  getProfileByUsername: (username) => axiosClient.get(`/p/${username}`),
  getMyProfile: () => axiosClient.get("/profile"),
  updateProfile: (data) => axiosClient.put("/profile", data),
  uploadAvatar: (formData) =>
    axiosClient.post("/profile/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};
