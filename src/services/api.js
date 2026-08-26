import axios from 'axios';

// One shared axios instance. Because vite.config.js proxies "/api" to our
// Express backend during development, we can just use relative paths here —
// no need to hardcode "http://localhost:5000" anywhere in our components.
const api = axios.create({
  baseURL: '/api',
});

// An "interceptor" runs before every single request goes out.
// Here we grab the JWT we saved in localStorage after login, and attach it
// to the Authorization header automatically — so we never have to
// remember to do this manually in every component.
api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('relastic_user'));
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export default api;
