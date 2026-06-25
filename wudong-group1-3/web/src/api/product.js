import request from './request';

const WEB_TOKEN = 'mock-web-token';

export function getProductList(params) {
  return request.get('/api/products/list', { params });
}

export function getProductDetail(id) {
  return request.get(`/api/products/detail/${id}`);
}

export function createProduct(data) {
  return request.post('/api/products/create', data, {
    headers: {
      Authorization: `Bearer ${WEB_TOKEN}`,
    },
  });
}

export function updateProduct(id, data) {
  return request.put(`/api/products/update/${id}`, data, {
    headers: {
      Authorization: `Bearer ${WEB_TOKEN}`,
    },
  });
}

export function favoriteProduct(id) {
  return request.post(`/api/products/favorite/${id}`, {}, {
    headers: {
      Authorization: `Bearer ${WEB_TOKEN}`,
    },
  });
}
