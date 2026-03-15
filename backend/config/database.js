const Database = require('better-sqlite3');
const path = require('path');

// Database file path
const dbPath = path.join(__dirname, '..', 'database.sqlite');

// Create database connection
let db;
try {
  db = new Database(dbPath);
  console.log('Connected to SQLite database (better-sqlite3).');
  initializeDatabase();
} catch (err) {
  console.error('Error opening database:', err);
  process.exit(1);
}

// Initialize database tables
function initializeDatabase() {
  // Products table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      price REAL NOT NULL,
      description TEXT,
      category TEXT,
      image_url TEXT,
      stock_quantity INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  // Users table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  // Orders table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      total_amount REAL NOT NULL,
      shipping_address TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id)
    )
  `).run();

  // Order items table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      product_id TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL,
      name TEXT NOT NULL,
      description TEXT,
      image_url TEXT,
      FOREIGN KEY (order_id) REFERENCES orders (id),
      FOREIGN KEY (product_id) REFERENCES products (id)
    )
  `).run();

  // Insert default products if table is empty
  const row = db.prepare('SELECT COUNT(*) as count FROM products').get();
  if (row && row.count === 0) {
    insertDefaultProducts();
  }
}

// Insert default products
function insertDefaultProducts() {
  const defaultProducts = [
    {
      id: 'campus-tee',
      name: 'Campus Graphic Tee',
      price: 3360,
      description: 'Soft cotton tee with bold Tanora print.',
      category: 'Campus Essentials',
      image_url: '/images/campus-tee.jpg',
      stock_quantity: 50
    },
    {
      id: 'campus-hoodie',
      name: 'Campus Hoodie',
      price: 4800,
      description: 'Comfortable hoodie perfect for study sessions.',
      category: 'Campus Essentials',
      image_url: '/images/campus-hoodie.jpg',
      stock_quantity: 25
    },
    {
      id: 'formal-shirt',
      name: 'Formal Shirt for Men',
      price: 4200,
      description: 'Professional formal shirt for presentations.',
      category: 'Formal Wear for Men',
      image_url: '/images/formal-shirt.jpg',
      stock_quantity: 30
    },
    {
      id: 'formal-blouse',
      name: 'Formal Blouse for Women',
      price: 3800,
      description: 'Elegant formal blouse for professional settings.',
      category: 'Formal Wear for Women',
      image_url: '/images/formal-blouse.jpg',
      stock_quantity: 20
    }
  ];

  const stmt = db.prepare(`
    INSERT INTO products (id, name, price, description, category, image_url, stock_quantity)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  defaultProducts.forEach(product => {
    stmt.run(
      product.id,
      product.name,
      product.price,
      product.description,
      product.category,
      product.image_url,
      product.stock_quantity
    );
  });

  console.log('Default products inserted.');
}


// Helper functions for database operations (using better-sqlite3)
function runAsync(sql, params = []) {
  return Promise.resolve(db.prepare(sql).run(...params));
}

function getAsync(sql, params = []) {
  return Promise.resolve(db.prepare(sql).get(...params));
}

function allAsync(sql, params = []) {
  return Promise.resolve(db.prepare(sql).all(...params));
}

// Database operations
const databaseOperations = {
  // Products
  getProducts: () => allAsync('SELECT * FROM products ORDER BY created_at DESC'),

  getProductById: (id) => getAsync('SELECT * FROM products WHERE id = ?', [id]),

  createProduct: async (product) => {
    const result = await runAsync(`
      INSERT INTO products (id, name, price, description, category, image_url, stock_quantity)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
      product.id,
      product.name,
      product.price,
      product.description,
      product.category,
      product.image_url,
      product.stock_quantity || 0
    ]);
    return { ...product, id: product.id };
  },

  updateProduct: async (id, updates) => {
    const fields = [];
    const values = [];

    Object.keys(updates).forEach(key => {
      if (key !== 'id' && key !== 'created_at') {
        fields.push(`${key} = ?`);
        values.push(updates[key]);
      }
    });

    if (fields.length === 0) return null;

    fields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    await runAsync(`UPDATE products SET ${fields.join(', ')} WHERE id = ?`, values);
    return databaseOperations.getProductById(id);
  },

  deleteProduct: async (id) => {
    const result = await runAsync('DELETE FROM products WHERE id = ?', [id]);
    return result.changes > 0;
  },

  // Users
  getUserByEmail: (email) => getAsync('SELECT * FROM users WHERE email = ?', [email]),

  getUserById: (id) => getAsync('SELECT id, name, email, created_at, updated_at FROM users WHERE id = ?', [id]),

  createUser: async (user) => {
    const result = await runAsync(`
      INSERT INTO users (name, email, password)
      VALUES (?, ?, ?)
    `, [user.name, user.email, user.password]);
    return { ...user, id: result.id };
  },

  // Orders
  createOrder: async (orderData) => {
    const result = await runAsync(`
      INSERT INTO orders (user_id, total_amount, shipping_address, status)
      VALUES (?, ?, ?, ?)
    `, [
      orderData.user_id,
      orderData.total_amount,
      orderData.shipping_address,
      orderData.status || 'pending'
    ]);
    return {
      ...orderData,
      id: result.id,
      status: orderData.status || 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
  },

  getUserOrders: (userId) => allAsync(`
    SELECT o.*, COUNT(oi.id) as item_count
    FROM orders o
    LEFT JOIN order_items oi ON o.id = oi.order_id
    WHERE o.user_id = ?
    GROUP BY o.id
    ORDER BY o.created_at DESC
  `, [userId]),

  getOrderById: (id) => getAsync('SELECT * FROM orders WHERE id = ?', [id]),

  updateOrderStatus: async (id, status) => {
    await runAsync('UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [status, id]);
    return databaseOperations.getOrderById(id);
  },

  // Order Items
  createOrderItem: async (item) => {
    const result = await runAsync(`
      INSERT INTO order_items (order_id, product_id, quantity, price, name, description, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
      item.order_id,
      item.product_id,
      item.quantity,
      item.price,
      item.name,
      item.description,
      item.image_url
    ]);
    return { ...item, id: result.id };
  },

  getOrderItems: (orderId) => allAsync('SELECT * FROM order_items WHERE order_id = ?', [orderId])
};

// Graceful shutdown
process.on('exit', () => db.close());
process.on('SIGINT', () => db.close());
process.on('SIGTERM', () => db.close());

module.exports = databaseOperations;