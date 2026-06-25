import request from './request';

export function adminLogin(data) {
  return request.post('/api/auth/login', data);
}

export function getProductList(params) {
  return request.get('/api/products/list', { params });
}

export function getProductDetail(id) {
  return request.get(`/api/products/detail/${id}`);
}

export function createProduct(data) {
  return request.post('/api/products/create', data);
}

export function updateProduct(id, data) {
  return request.put(`/api/products/update/${id}`, data);
}

export function deleteProduct(id) {
  return request.delete(`/api/products/delete/${id}`);
}

export function toggleProductStatus(id, status) {
  return request.post(`/api/products/toggle-status/${id}`, { status });
}
