
USE shopsync;

-- CUSTOMERS
INSERT INTO customers (name, email, password_hash) VALUES
('Ekansh', 'ekansh@test.com', 'demo_hash_1'),
('Rahul', 'rahul@test.com', 'demo_hash_2'),
('Aman', 'aman@test.com', 'demo_hash_3');

-- CATEGORIES
INSERT INTO categories (category_name) VALUES
('Electronics'),
('Accessories'),
('Clothing');

-- PRODUCTS
INSERT INTO products
(category_id, product_name, description, price) VALUES
(1, 'Wireless Headphones', 'Bluetooth headphones', 2499),
(1, 'Smart Watch', 'Fitness smartwatch', 3999),
(2, 'Wireless Mouse', 'Ergonomic mouse', 799),
(3, 'Hoodie', 'Cotton hoodie', 1299),
(2, 'Mechanical Keyboard', 'RGB keyboard', 2999);

-- INVENTORY
INSERT INTO inventory (product_id, stock_quantity) VALUES
(1, 10),
(2, 15),
(3, 20),
(4, 12),
(5, 8);

-- CARTS
INSERT INTO carts (customer_id) VALUES
(1), (2), (3);

-- CART ITEMS
INSERT INTO cart_items (cart_id, product_id, quantity) VALUES
(1, 1, 1),
(1, 3, 2),
(2, 2, 1),
(3, 5, 1);

-- REVIEWS
INSERT INTO reviews
(customer_id, product_id, rating, comment) VALUES
(1, 1, 5, 'Excellent headphones'),
(2, 2, 4, 'Good smartwatch'),
(3, 3, 5, 'Great value for money');
