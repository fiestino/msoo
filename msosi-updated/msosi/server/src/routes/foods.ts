import { Router, Request, Response } from 'express';
import pool from '../config/database';

const router = Router();

// Get all foods (with optional search)
router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const { q, category, sort } = req.query;
    let query = `
      SELECT fi.*, r.name as restaurant_name
      FROM food_items fi
      LEFT JOIN restaurants r ON fi.restaurant_id = r.id
      WHERE fi.is_available = TRUE
    `;
    const params: string[] = [];

    if (q) {
      params.push(`%${q}%`);
      query += ` AND (fi.name ILIKE $${params.length} OR fi.description ILIKE $${params.length} OR fi.category ILIKE $${params.length} OR r.name ILIKE $${params.length})`;
    }

    if (category && category !== 'All') {
      params.push(category as string);
      query += ` AND fi.category = $${params.length}`;
    }

    switch (sort) {
      case 'price-low':
        query += ' ORDER BY fi.price ASC';
        break;
      case 'price-high':
        query += ' ORDER BY fi.price DESC';
        break;
      case 'rating':
        query += ' ORDER BY fi.rating DESC';
        break;
      default:
        query += ' ORDER BY fi.review_count DESC';
    }

    const result = await pool.query(query, params);
    res.json({ foods: result.rows });
  } catch (error) {
    console.error('Get foods error:', error);
    res.status(500).json({ error: 'Failed to get foods' });
  }
});

// Get single food
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      `SELECT fi.*, r.name as restaurant_name
       FROM food_items fi
       LEFT JOIN restaurants r ON fi.restaurant_id = r.id
       WHERE fi.id = $1`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Food item not found' });
      return;
    }

    res.json({ food: result.rows[0] });
  } catch (error) {
    console.error('Get food error:', error);
    res.status(500).json({ error: 'Failed to get food' });
  }
});

export default router;
