import { Router, Request, Response } from 'express';
import pool from '../config/database';
import { authenticate, AuthRequest, requireRole } from '../middleware/auth';

const router = Router();

// Get all restaurants
router.get('/', async (_req: Request, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      'SELECT * FROM restaurants ORDER BY rating DESC'
    );
    res.json({ restaurants: result.rows });
  } catch (error) {
    console.error('Get restaurants error:', error);
    res.status(500).json({ error: 'Failed to get restaurants' });
  }
});

// Get single restaurant with menu
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const restaurant = await pool.query(
      'SELECT * FROM restaurants WHERE id = $1',
      [req.params.id]
    );

    if (restaurant.rows.length === 0) {
      res.status(404).json({ error: 'Restaurant not found' });
      return;
    }

    const menu = await pool.query(
      'SELECT * FROM food_items WHERE restaurant_id = $1 AND is_available = TRUE ORDER BY category, name',
      [req.params.id]
    );

    res.json({
      restaurant: restaurant.rows[0],
      menu: menu.rows,
    });
  } catch (error) {
    console.error('Get restaurant error:', error);
    res.status(500).json({ error: 'Failed to get restaurant' });
  }
});

// Create restaurant (restaurant owner)
router.post('/', authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, description, image, logo, deliveryTime, deliveryFee, minOrder, address, phone, categories } = req.body;

    const result = await pool.query(
      `INSERT INTO restaurants (owner_id, name, description, image, logo, delivery_time, delivery_fee, min_order, address, phone, categories)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [req.userId, name, description, image, logo, deliveryTime, deliveryFee, minOrder, address, phone, categories]
    );

    res.status(201).json({ restaurant: result.rows[0] });
  } catch (error) {
    console.error('Create restaurant error:', error);
    res.status(500).json({ error: 'Failed to create restaurant' });
  }
});

// Add menu item
router.post('/:id/menu', authenticate, requireRole('restaurant', 'admin'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, description, image, price, originalPrice, prepTime, category, tags } = req.body;

    const result = await pool.query(
      `INSERT INTO food_items (restaurant_id, name, description, image, price, original_price, prep_time, category, tags)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [req.params.id, name, description, image, price, originalPrice, prepTime, category, tags]
    );

    res.status(201).json({ item: result.rows[0] });
  } catch (error) {
    console.error('Add menu item error:', error);
    res.status(500).json({ error: 'Failed to add menu item' });
  }
});

// Restaurant dashboard stats
router.get('/:id/stats', authenticate, requireRole('restaurant', 'admin'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const todayOrders = await pool.query(
      `SELECT COUNT(*) as count, COALESCE(SUM(total), 0) as revenue
       FROM orders WHERE restaurant_id = $1 AND created_at >= CURRENT_DATE`,
      [req.params.id]
    );

    const totalOrders = await pool.query(
      `SELECT COUNT(*) as count, COALESCE(SUM(total), 0) as revenue
       FROM orders WHERE restaurant_id = $1`,
      [req.params.id]
    );

    res.json({
      today: todayOrders.rows[0],
      total: totalOrders.rows[0],
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to get stats' });
  }
});

export default router;
