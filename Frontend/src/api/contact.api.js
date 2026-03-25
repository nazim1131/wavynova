import axiosClient from "./axiosClient";

export const contactAPI = {
  submitForm: (contactData) => {
    return axiosClient.post("/contact", contactData);
  },
};
