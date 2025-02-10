import axios from "axios";
import Cookie from "js-cookie";
import { fetchAuthSession } from "aws-amplify/auth";

export const addons = axios.create({
  baseURL: process.env.NEXT_PUBLIC_ADDONS_ENDPOINT,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const notification = axios.create({
  baseURL: process.env.NEXT_PUBLIC_NOTIFICATION_ENDPOINT,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log("Unauthorized, redirecting...");
    }
    return Promise.reject(error);
  },
);

// export default axios;
