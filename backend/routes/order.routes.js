// routes/order.routes.js
const express = require('express');
const Order = require('../models/Order');
const auth = require('../middleware/auth');

const router = express.Router();

// POST /api/orders — create order
router.post('/', auth, async (req, res) => {
  try {
    const { table, date, time, items, total } = req.body;

    if (!table || !date || !time || !items || !Array.isArray(items) || items.length === 0 || typeof total !== 'number' || total <= 0) {
      return res.status(400).json({ message: 'Invalid order data.' });
    }

    const order = new Order({
      user: req.user.id,
      table,
      date,
      time,
      items,
      total
    });

    await order.save();
    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to place order.' });
  }
});

// GET /api/orders — get user's orders
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch orders.' });
  }
});


module.exports = router;