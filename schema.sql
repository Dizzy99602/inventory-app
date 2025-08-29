-- Drop tables if they already exist (for resetting DB)
DROP TABLE IF EXISTS items CASCADE;
DROP TABLE IF EXISTS categories CASCADE;

-- Categories table
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Items table
CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    quantity INT DEFAULT 0 CHECK (quantity >= 0),
    price DECIMAL(10,2) CHECK (price >= 0),
    category_id INT NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Some sample data (optional for testing)
INSERT INTO categories (name, description)
VALUES
  ('Electronics', 'Devices and gadgets'),
  ('Furniture', 'Home and office furniture'),
  ('Groceries', 'Everyday food and supplies');

INSERT INTO items (name, description, quantity, price, category_id)
VALUES
  ('Laptop', 'Dell Inspiron 15', 10, 55000.00, 1),
  ('Office Chair', 'Ergonomic chair with headrest', 5, 7500.00, 2),
  ('Rice 5kg', 'Premium Basmati Rice', 20, 600.00, 3);
