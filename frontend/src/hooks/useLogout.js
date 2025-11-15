import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios.js";

export const useLogout = () => {
  return useMutation({
    mutationFn: async () => {
      const response = await axiosInstance.post("/auth/signout");
      return response.data;
    }
  });
};
