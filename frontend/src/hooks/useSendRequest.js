import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios.js";

export const useSendRequest = () => {
  return useMutation({
    mutationFn: async (userId) => {
      const response = await axiosInstance.post(`/users/${userId}/request`);
      return response.data;
    },
  });
};