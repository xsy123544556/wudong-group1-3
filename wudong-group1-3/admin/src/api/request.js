import axios from 'axios';
import { getToken } from '../utils/auth';

const request = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 10000,
});

request.interceptors.request.use(config => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

request.interceptors.response.use(
  response => {
    const payload = response.data;
    if (payload.code !== 200) {
      return Promise.reject(new Error(payload.message || '请求失败'));
    }
    return payload;
  },
  error => Promise.reject(error)
);

export default request;
