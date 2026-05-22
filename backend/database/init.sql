-- ============================================================
-- Restaurant Order Management — MySQL setup script
-- Run this in MySQL Workbench (connected to local MySQL Server)
-- ============================================================

-- 1) Create database
CREATE DATABASE IF NOT EXISTS restaurant_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE restaurant_db;

-- 2) Drop tables if re-running (optional — removes all data)
-- DROP TABLE IF EXISTS order_items;
-- DROP TABLE IF EXISTS orders;
-- DROP TABLE IF EXISTS menu_items;

-- 3) Menu items
CREATE TABLE IF NOT EXISTS menu_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(60) NOT NULL,
  price DOUBLE NOT NULL,
  description VARCHAR(255) NULL,
  image_url VARCHAR(500) NULL,
  is_available TINYINT(1) NOT NULL DEFAULT 1,
  INDEX ix_menu_items_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4) Orders
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'pending',
  subtotal DOUBLE NOT NULL DEFAULT 0,
  tax_amount DOUBLE NOT NULL DEFAULT 0,
  total_amount DOUBLE NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX ix_orders_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5) Order line items
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  menu_item_id INT NOT NULL,
  item_name VARCHAR(120) NOT NULL,
  quantity INT NOT NULL,
  unit_price DOUBLE NOT NULL,
  line_total DOUBLE NOT NULL,
  CONSTRAINT fk_order_items_order
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_order_items_menu
    FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6) Sample menu data (optional)
INSERT INTO menu_items (name, category, price, description, is_available) VALUES
  ('Margherita Pizza', 'Pizza', 299.00, 'Classic cheese pizza', 1),
  ('Paneer Butter Masala', 'Main Course', 249.00, 'Rich creamy curry', 1),
  ('Veg Burger', 'Fast Food', 149.00, 'Crispy veg patty', 1),
  ('Cold Coffee', 'Beverages', 99.00, 'Iced blended coffee', 1),
  ('Chocolate Brownie', 'Dessert', 129.00, 'Warm fudge brownie', 1);

-- 7) Verify
SELECT 'menu_items' AS tbl, COUNT(*) AS rows FROM menu_items
UNION ALL
SELECT 'orders', COUNT(*) FROM orders
UNION ALL
SELECT 'order_items', COUNT(*) FROM order_items;
