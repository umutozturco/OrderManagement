import axios from "axios";

export const api = axios.create({
  baseURL: "", // Vite proxy kullanıyoruz
  timeout: 15000,
});
