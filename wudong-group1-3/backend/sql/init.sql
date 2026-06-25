CREATE DATABASE IF NOT EXISTS wudong_group1 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE wudong_group1;

CREATE TABLE IF NOT EXISTS product_category (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  description VARCHAR(255) DEFAULT '',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  is_deleted TINYINT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS product (
  id INT PRIMARY KEY AUTO_INCREMENT,
  category_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  cover_image VARCHAR(255) DEFAULT '',
  summary VARCHAR(255) DEFAULT '',
  description TEXT NOT NULL,
  craft_intro TEXT NOT NULL,
  inheritor_info TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'on_sale',
  base_price DECIMAL(10, 2) DEFAULT 0.00,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  is_deleted TINYINT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS product_sku (
  id INT PRIMARY KEY AUTO_INCREMENT,
  product_id INT NOT NULL,
  sku_code VARCHAR(50) NOT NULL,
  spec_name VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) DEFAULT 0.00,
  stock INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  is_deleted TINYINT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS product_image (
  id INT PRIMARY KEY AUTO_INCREMENT,
  product_id INT NOT NULL,
  image_url VARCHAR(255) NOT NULL,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  is_deleted TINYINT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS favorite (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  is_deleted TINYINT DEFAULT 0,
  UNIQUE KEY uk_user_product (user_id, product_id)
);

CREATE TABLE IF NOT EXISTS admin_user (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL,
  nickname VARCHAR(50) DEFAULT '',
  role VARCHAR(20) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  is_deleted TINYINT DEFAULT 0
);

INSERT INTO product_category (name, description, sort_order)
VALUES
('银饰', '苗族传统银饰工艺商品', 1),
('蜡染', '手工蜡染布艺商品', 2),
('刺绣', '苗绣服饰与文创商品', 3);

INSERT INTO admin_user (username, password, nickname, role)
VALUES ('admin', '123456', '系统管理员', 'admin');

INSERT INTO product (
  category_id, name, cover_image, summary, description, craft_intro, inheritor_info, status, base_price
) VALUES (
  1,
  '苗银手镯',
  'https://images.unsplash.com/photo-1617038260897-41a1f14a7f10?auto=format&fit=crop&w=800&q=80',
  '手工锻造苗银手镯，适合作为民族特色伴手礼。',
  '采用传统苗银工艺制作，纹样取自苗寨祈福图腾，适合日常佩戴与节庆收藏。',
  '工艺流程包括熔银、锻片、錾刻、抛光等多个步骤，保留了非遗手工制作痕迹。',
  '传承人杨阿妹，20年苗银制作经验，长期参与非遗展演与培训。',
  'on_sale',
  299.00
);

INSERT INTO product_sku (product_id, sku_code, spec_name, price, stock)
VALUES
(1, 'MY-SZ-001', '标准款', 299.00, 12),
(1, 'MY-SZ-002', '礼盒款', 359.00, 6);

INSERT INTO product_image (product_id, image_url, sort_order)
VALUES
(1, 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80', 1),
(1, 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80', 2);
