import axios from 'axios';

const request = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 10000,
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
