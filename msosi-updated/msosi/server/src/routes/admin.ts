import { Router, Response } from 'express';
import pool from '../config/database';
import { authenticate, AuthRequest, requireRole } from '../middleware/auth';

const router = Router();

// All admin routes require authentication and admin role
router.use(authenticate);
router.use(requireRole('admin'));

// ─── Dashboard Stats ───
router.get('/stats', async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const [users, restaurants, riders, orders, revenue] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM users'),
      pool.query("SELECT COUNT(*) FROM restaurants"),
      pool.query("SELECT COUNT(*) FROM users WHERE role = 'rider'"),
      pool.query('SELECT COUNT(*) FROM orders'),
      pool.query("SELECT COALESCE(SUM(total), 0) as total FROM orders WHERE payment_status = 'completed'"),
    ]);

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const [todayOrders, todayRevenue] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM orders WHERE created_at >= $1', [todayStart]),
      pool.query(
        "SELECT COALESCE(SUM(total), 0) as total FROM orders WHERE payment_status = 'completed' AND created_at >= $1",
        [todayStart]
      ),
    ]);

    res.json({
      stats: {
        totalUsers: parseInt(users.rows[0].count),
        totalRestaurants: parseInt(restaurants.rows[0].count),
        totalRiders: parseInt(riders.rows[0].count),
        totalOrders: parseInt(orders.rows[0].count),
        totalRevenue: parseFloat(revenue.rows[0].total),
        todayOrders: parseInt(todayOrders.rows[0].count),
        todayRevenue: parseFloat(todayRevenue.rows[0].total),
      },
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({ error: 'Failed to get stats' });
  }
});

// ─── User Management ───
router.get('/users', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { role, search } = req.query;
    let query = 'SELECT id, name, email, phone, role, avatar, is_verified, created_at FROM users';
    const params: string[] = [];
    const conditions: string[] = [];

    if (role) {
      params.push(role as string);
      conditions.push(`role = $${params.length}`);
    }
    if (search) {
      params.push(`%${search}%`);
      conditions.push(`(name ILIKE $${params.length} OR email ILIKE $${params.length})`);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }
    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    res.json({ users: result.rows });
  } catch (error) {
    console.error('List users error:', error);
    res.status(500).json({ error: 'Failed to list users' });
  }
});

router.post('/users/:id/ban', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      'UPDATE users SET is_verified = FALSE WHERE id = $1 RETURNING id, name, email, role, is_verified',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json({ user: result.rows[0], message: 'User banned' });
  } catch (error) {
    console.error('Ban user error:', error);
    res.status(500).json({ error: 'Failed to ban user' });
  }
});

router.post('/users/:id/unban', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      'UPDATE users SET is_verified = TRUE WHERE id = $1 RETURNING id, name, email, role, is_verified',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json({ user: result.rows[0], message: 'User unbanned' });
  } catch (error) {
    console.error('Unban user error:', error);
    res.status(500).json({ error: 'Failed to unban user' });
  }
});

// ─── Food Item Management ───
router.get('/foods', async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await pool.query(`
      SELECT f.*, r.name as restaurant_name
      FROM food_items f
      LEFT JOIN restaurants r ON f.restaurant_id = r.id
      ORDER BY f.created_at DESC
    `);
    res.json({ foods: result.rows });
  } catch (error) {
    console.error('List foods error:', error);
    res.status(500).json({ error: 'Failed to list foods' });
  }
});

router.post('/foods', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      name, description, price, originalPrice, image, category,
      restaurantId, prepTime, tags, discount, isAvailable = true,
    } = req.body;

    if (!name || !price || !restaurantId) {
      res.status(400).json({ error: 'Name, price, and restaurant are required' });
      return;
    }

    const result = await pool.query(
      `INSERT INTO food_items (name, description, price, original_price, image, category,
        restaurant_id, prep_time, tags, discount, is_available)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [name, description, price, originalPrice, image, category,
        restaurantId, prepTime, JSON.stringify(tags || []), discount, isAvailable]
    );

    res.status(201).json({ item: result.rows[0] });
  } catch (error) {
    console.error('Create food error:', error);
    res.status(500).json({ error: 'Failed to create food item' });
  }
});

router.put('/foods/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      name, description, price, originalPrice, image, category,
      restaurantId, prepTime, tags, discount, isAvailable,
    } = req.body;

    const result = await pool.query(
      `UPDATE food_items SET
        name = COALESCE($1, name),
        description = COALESCE($2, description),
        price = COALESCE($3, price),
        original_price = COALESCE($4, original_price),
        image = COALESCE($5, image),
        category = COALESCE($6, category),
        restaurant_id = COALESCE($7, restaurant_id),
        prep_time = COALESCE($8, prep_time),
        tags = COALESCE($9, tags),
        discount = COALESCE($10, discount),
        is_available = COALESCE($11, is_available)
       WHERE id = $12
       RETURNING *`,
      [name, description, price, originalPrice, image, category,
        restaurantId, prepTime, tags ? JSON.stringify(tags) : null, discount, isAvailable, req.params.id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Food item not found' });
      return;
    }

    res.json({ item: result.rows[0] });
  } catch (error) {
    console.error('Update food error:', error);
    res.status(500).json({ error: 'Failed to update food item' });
  }
});

router.delete('/foods/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await pool.query('DELETE FROM food_items WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Food item not found' });
      return;
    }
    res.json({ success: true });
  } catch (error) {
    console.error('Delete food error:', error);
    res.status(500).json({ error: 'Failed to delete food item' });
  }
});

// ─── Restaurant Management ───
router.post('/restaurants', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      name, description, image, logo, phone, address,
      deliveryTime, deliveryFee, minOrder, categories, ownerId,
    } = req.body;

    if (!name) {
      res.status(400).json({ error: 'Restaurant name is required' });
      return;
    }

    const result = await pool.query(
      `INSERT INTO restaurants (name, description, image, logo, phone, address,
        delivery_time, delivery_fee, min_order, categories, owner_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [name, description, image, logo, phone, address,
        deliveryTime, deliveryFee, minOrder, JSON.stringify(categories || []), ownerId]
    );

    res.status(201).json({ restaurant: result.rows[0] });
  } catch (error) {
    console.error('Create restaurant error:', error);
    res.status(500).json({ error: 'Failed to create restaurant' });
  }
});

router.put('/restaurants/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      name, description, image, logo, phone, address,
      deliveryTime, deliveryFee, minOrder, categories, isOpen,
    } = req.body;

    const result = await pool.query(
      `UPDATE restaurants SET
        name = COALESCE($1, name),
        description = COALESCE($2, description),
        image = COALESCE($3, image),
        logo = COALESCE($4, logo),
        phone = COALESCE($5, phone),
        address = COALESCE($6, address),
        delivery_time = COALESCE($7, delivery_time),
        delivery_fee = COALESCE($8, delivery_fee),
        min_order = COALESCE($9, min_order),
        categories = COALESCE($10, categories),
        is_open = COALESCE($11, is_open)
       WHERE id = $12
       RETURNING *`,
      [name, description, image, logo, phone, address,
        deliveryTime, deliveryFee, minOrder, categories ? JSON.stringify(categories) : null, isOpen, req.params.id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Restaurant not found' });
      return;
    }

    res.json({ restaurant: result.rows[0] });
  } catch (error) {
    console.error('Update restaurant error:', error);
    res.status(500).json({ error: 'Failed to update restaurant' });
  }
});

router.delete('/restaurants/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await pool.query('DELETE FROM restaurants WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Restaurant not found' });
      return;
    }
    res.json({ success: true });
  } catch (error) {
    console.error('Delete restaurant error:', error);
    res.status(500).json({ error: 'Failed to delete restaurant' });
  }
});

export default router;
