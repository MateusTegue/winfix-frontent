import axios from "axios";
import { getCurrentAuthToken } from "@soporte/auth";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

export const api = axios.create({headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  if (!apiUrl) {
    throw new Error("La URL de la API no está configurada.");
  }

  config.baseURL = apiUrl.replace(/\/$/, "");
  const token = getCurrentAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
