import axios from "axios";
import { ACCESS_TOKEN } from "./constants";

const apiUrl="https://48740023-bfd0-462c-8529-7356db8b4e29-dev.e1-us-east-azure.choreoapis.dev/pythondjango-webapp/backend/v1.0/"

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL : apiUrl
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
