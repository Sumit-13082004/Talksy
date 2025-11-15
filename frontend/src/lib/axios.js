import axios from "axios";

const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:5001/api" : "/api";

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  // To send cookies (such as authentication tokens) with requests,
  // set withCredentials: true. This allows the browser to include cookies
  // (like session cookies or JWT tokens) when making cross-site requests.
  withCredentials: true,
//   407BFF
});