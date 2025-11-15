import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios.js";

export const useLogin = () => {
  return useMutation({
    mutationFn: async (data) => {
      const response = await axiosInstance.post("/auth/signin", data);
      return response.data;
    },
  });
};
