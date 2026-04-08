-- Решение sql_homework.docx (PostgreSQL)

-- БЛОК 1 — создание таблиц
CREATE TABLE IF NOT EXISTS customers (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(120),
    city VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    price INT NOT NULL,
    available BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES customers(id) ON DELETE SET NULL,
    product_id INT REFERENCES products(id) ON DELETE SET NULL,
    quantity INT
);

-- БЛОК 2 — вставка данных (по 5 записей)
INSERT INTO customers (full_name, email, city) VALUES
('Dias Nurgali', 'dias@mail.com', 'Astana'),
('Aruzhan Aman', 'aruzhan@mail.com', 'Almaty'),
('Madina Sapar', NULL, 'Shymkent'),
('Ruslan Omar', 'ruslan@mail.com', 'Astana'),
('Aigerim Toleu', 'aigerim@mail.com', 'Karaganda');

INSERT INTO products (title, price, available) VALUES
('Laptop', 550000, true),
('Phone', 220000, true),
('Mouse', 9000, true),
('Keyboard', 15000, true),
('USB Cable', 1500, true);

INSERT INTO orders (customer_id, product_id, quantity) VALUES
(1, 1, 1),
(2, 2, 2),
(3, 3, 3),
(4, 4, 1),
(5, 5, 5);

-- БЛОК 3 — SELECT / WHERE
-- 1
SELECT * FROM customers;
-- 2
SELECT full_name, city FROM customers;
-- 3
SELECT * FROM customers WHERE city = 'Astana';
-- 4
SELECT * FROM customers WHERE email IS NULL;
-- 5
SELECT * FROM products;
-- 6
SELECT * FROM products WHERE price > 10000;
-- 7
SELECT * FROM products WHERE available = true;
-- 8
SELECT * FROM orders;
-- 9
SELECT * FROM orders WHERE quantity > 2;

-- БЛОК 4 — UPDATE
-- 10
UPDATE customers
SET email = 'updated_dias@mail.com'
WHERE id = 1;

-- 11
UPDATE products
SET available = false
WHERE id = 3;

-- 12
UPDATE products
SET price = 240000
WHERE id = 2;

-- БЛОК 5 — DELETE
-- 13
DELETE FROM customers WHERE id = 5;
-- 14
DELETE FROM products WHERE price < 2000;
-- 15
DELETE FROM orders WHERE id = 5;
