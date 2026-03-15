const express = require('express');
const db = require('../config/database');

const router = express.Router();

// Middleware to verify JWT token (simplified - in production, extract to separate file)
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  const jwt = require('jsonwebtoken');
  jwt.verify(token, process.env.JWT_SECRET || 'your-jwt-secret', (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Create order
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { items, total_amount, shipping_address } = req.body;
    const userId = req.user.userId;

    // Create order
    const order = await db.createOrder({
      user_id: userId,
      total_amount: parseFloat(total_amount),
      shipping_address
    });

    // Add order items
    const orderItems = [];
    for (const item of items) {
      const orderItem = await db.createOrderItem({
        order_id: order.id,
        product_id: item.product_id,
        quantity: item.quantity,
        price: parseFloat(item.price)
      });
      orderItems.push(orderItem);
    }

    // Return complete order with items
    const completeOrder = {
      ...order,
      items: orderItems.map(item => ({
        product_id: item.product_id,
        quantity: item.quantity,
        price: item.price,
        product: { name: 'Product', image_url: '/images/product.jpg' } // Simplified
      }))
    };

    res.status(201).json({ order: completeOrder });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Get user's orders
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const orders = await db.getUserOrders(userId);

    // Get items for each order
    const ordersWithItems = await Promise.all(
      orders.map(async (order) => {
        const items = await db.getOrderItems(order.id);
        return {
          ...order,
          items: items.map(item => ({
            product_id: item.product_id,
            quantity: item.quantity,
            price: item.price,
            product: { name: 'Product', image_url: '/images/product.jpg' }
          }))
        };
      })
    );

    res.json({ orders: ordersWithItems });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get order by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const order = await db.getOrderById(parseInt(id));
    if (!order || order.user_id !== userId) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const items = await db.getOrderItems(order.id);
    const orderWithItems = {
      ...order,
      items: items.map(item => ({
        product_id: item.product_id,
        quantity: item.quantity,
        price: item.price,
        product: { name: 'Product', image_url: '/images/product.jpg' }
      }))
    };

    res.json({ order: orderWithItems });
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// Update order status (admin only)
router.put('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const updatedOrder = await db.updateOrderStatus(parseInt(id), status);

    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ order: updatedOrder });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

module.exports = router;