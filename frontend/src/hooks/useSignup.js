import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios";

export const useSignup = () => {
  return useMutation({
    mutationFn: async (data) => {
      const response = await axiosInstance.post("/auth/signup", data);
      return response.data;
    },
  });
};
