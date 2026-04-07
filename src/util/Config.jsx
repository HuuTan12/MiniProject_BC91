// src/util/Config.jsx
import axios from 'axios';


export const USERLOGIN = 'userLogin';
export const ACCESSTOKEN = 'accessToken';


export const saveLocalStorageString = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const getLocalStorageString = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

export const removeStore = (key) => {
  localStorage.removeItem(key);
};

// ==================== COOKIE ====================
export const saveCookie = (key, value, days = 7) => {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${key}=${value};expires=${date.toUTCString()};path=/`;
};

// ==================== AXIOS ====================
export const httpClient = axios.create({
  baseURL: 'https://shop.cyberlearn.vn',
  timeout: 30000,
});

// Tự động gắn token vào mọi request
httpClient.interceptors.request.use(
  (config) => {
    const token = getLocalStorageString(ACCESSTOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default httpClient;