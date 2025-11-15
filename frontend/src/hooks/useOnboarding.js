import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios.js";

export const useOnboarding = () => {
  return useMutation({
    mutationFn: async (data) => {
      const response = await axiosInstance.post("/auth/onboarding", data);
      return response.data;
    },
  });
};
