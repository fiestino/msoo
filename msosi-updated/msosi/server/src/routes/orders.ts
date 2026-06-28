import { Router, Response } from 'express';
import pool from '../config/database';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

// Create order (payment is final - no cancellation)
router.post('/', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      restaurantId,
      items,
      subtotal,
      deliveryFee,
      total,
      paymentMethod,
      deliveryAddress,
      specialInstructions,
    } = req.body;

    // Validate payment immediately
    if (!paymentMethod) {
      res.status(400).json({ error: 'Payment method is required' });
      return;
    }

    const result = await pool.query(
      `INSERT INTO orders (customer_id, restaurant_id, items, subtotal, delivery_fee, total,
        payment_method, payment_status, delivery_address, special_instructions, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'completed', $8, $9, 'placed')
       RETURNING *`,
      [
        req.userId,
        restaurantId,
        JSON.stringify(items),
        subtotal,
        deliveryFee,
        total,
        paymentMethod,
        JSON.stringify(deliveryAddress),
        specialInstructions,
      ]
    );

    // Create payment record
    await pool.query(
      `INSERT INTO payments (order_id, user_id, amount, method, status)
       VALUES ($1, $2, $3, $4, 'completed')`,
      [result.rows[0].id, req.userId, total, paymentMethod]
    );

    // Create notification for restaurant
    await pool.query(
      `INSERT INTO notifications (user_id, title, message, type)
       SELECT owner_id, 'New Order!', 'You have a new order #' || $1, 'order'
       FROM restaurants WHERE id = $2`,
      [result.rows[0].id, restaurantId]
    );

    res.status(201).json({ order: result.rows[0] });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Get user's orders
router.get('/', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      `SELECT o.*, r.name as restaurant_name
       FROM orders o
       LEFT JOIN restaurants r ON o.restaurant_id = r.id
       WHERE o.customer_id = $1
       ORDER BY o.created_at DESC`,
      [req.userId]
    );
    res.json({ orders: result.rows });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Failed to get orders' });
  }
});

// Get single order
router.get('/:id', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      `SELECT o.*, r.name as restaurant_name, u.name as rider_name
       FROM orders o
       LEFT JOIN restaurants r ON o.restaurant_id = r.id
       LEFT JOIN users u ON o.rider_id = u.id
       WHERE o.id = $1 AND (o.customer_id = $2 OR o.rider_id = $2)`,
      [req.params.id, req.userId]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Order not found' });
      return;
    }

    res.json({ order: result.rows[0] });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ error: 'Failed to get order' });
  }
});

// Update order status (restaurant/rider/admin only)
router.patch('/:id/status', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status } = req.body;
    const validStatuses = ['confirmed', 'preparing', 'ready', 'picked_up', 'on_the_way', 'delivered'];

    if (!validStatuses.includes(status)) {
      res.status(400).json({ error: 'Invalid status' });
      return;
    }

    // Prevent cancellation - orders cannot be cancelled once placed
    if (status === 'cancelled') {
      res.status(403).json({
        error: 'Orders cannot be cancelled. All payments are final and non-refundable.',
      });
      return;
    }

    const result = await pool.query(
      `UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *`,
      [status, req.params.id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Order not found' });
      return;
    }

    res.json({ order: result.rows[0] });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

export default router;
