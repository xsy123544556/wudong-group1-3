# 接口联调说明

本目录用于存放接口联调说明与截图。

## 建议截图内容

- `product-list.png`：商品分页列表接口测试
- `product-detail.png`：商品详情接口测试
- `product-create.png`：商品新增接口测试
- `product-update.png`：商品更新接口测试
- `product-delete.png`：商品软删除接口测试
- `admin-login.png`：管理员登录接口测试
- `favorite-create.png`：收藏接口测试

## 示例请求

### 管理员登录

```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "123456"
}
```

### 商品列表

```http
GET /api/products/list?page=1&pageSize=10&keyword=银饰
```

### 商品详情

```http
GET /api/products/detail/1
```

### 商品新增

```http
POST /api/products/create
Authorization: Bearer <token>
Content-Type: application/json
```

### 商品更新

```http
PUT /api/products/update/1
Authorization: Bearer <token>
Content-Type: application/json
```

### 商品删除

```http
DELETE /api/products/delete/1
Authorization: Bearer <token>
```
