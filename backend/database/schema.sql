-- Create database
CREATE DATABASE tanora_ecommerce;

-- Connect to the database
\c tanora_ecommerce;

-- Create users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create products table
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image_url VARCHAR(500),
    category VARCHAR(100),
    stock_quantity INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create orders table
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    total_amount DECIMAL(10, 2) NOT NULL,
    shipping_address TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create order_items table
CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);

-- Insert sample products
INSERT INTO products (name, description, price, image_url, category, stock_quantity) VALUES
('Premium Cotton T-Shirt', 'Comfortable and stylish cotton t-shirt perfect for everyday wear', 29.99, '/images/tshirt.jpg', 'Clothing', 50),
('Wireless Bluetooth Headphones', 'High-quality wireless headphones with noise cancellation', 89.99, '/images/headphones.jpg', 'Electronics', 25),
('Leather Crossbody Bag', 'Elegant leather bag with multiple compartments', 79.99, '/images/bag.jpg', 'Accessories', 15),
('Running Shoes', 'Lightweight running shoes with advanced cushioning', 119.99, '/images/shoes.jpg', 'Footwear', 30),
('Smart Watch', 'Feature-rich smartwatch with health tracking', 199.99, '/images/smartwatch.jpg', 'Electronics', 20),
('Sunglasses', 'UV protection sunglasses with polarized lenses', 49.99, '/images/sunglasses.jpg', 'Accessories', 40),
('Yoga Mat', 'Non-slip yoga mat for comfortable workouts', 39.99, '/images/yogamat.jpg', 'Sports', 35),
('Coffee Maker', 'Programmable coffee maker with thermal carafe', 69.99, '/images/coffeemaker.jpg', 'Home', 12);