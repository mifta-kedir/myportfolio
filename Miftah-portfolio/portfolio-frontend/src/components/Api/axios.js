import axios from "axios";
const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5050/api";

const axiosBase = axios.create({
  baseURL: apiUrl,
});

export default axiosBase;
