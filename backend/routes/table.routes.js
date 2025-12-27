// backend/routes/table.routes.js
const express = require('express');
const Order = require('../models/Order');
const router = express.Router();

const STATIC_TABLES = [
  { id: '1', name: 'Table 1', seats: 2 },
  { id: '2', name: 'Table 2', seats: 2 },
  { id: '3', name: 'Table 3', seats: 4 },
  { id: '4', name: 'Table 4', seats: 4 },
  { id: '5', name: 'Table 5', seats: 6 },
  { id: '6', name: 'Table 6', seats: 8 },
];

router.get('/', async (req, res) => {
  const { date, time } = req.query;

  if (!date || !time) {
    return res.status(400).json({ message: 'Date and time are required.' });
  }

  try {
    // Find all orders with the same date & time
    const existingOrders = await Order.find({ date, time });

    const bookedTableIds = new Set(existingOrders.map(order => order.table.id));

    const tablesWithAvailability = STATIC_TABLES.map(table => ({
      ...table,
      isAvailable: !bookedTableIds.has(table.id)
    }));

    res.json(tablesWithAvailability);
  } catch (err) {
    console.error('Error checking table availability:', err);
    res.status(500).json({ message: 'Failed to load table availability.' });
  }
});

module.exports = router;