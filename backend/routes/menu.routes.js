// routes/menu.routes.js
const express = require('express');
const router = express.Router();

const menuItems = [
  { name: "Filter Coffee", description: "Traditional South Indian filter coffee", price: 40, category: "Beverages" },
  { name: "Lassi", description: "Refreshing yogurt drink", price: 50, category: "Beverages" },
  { name: "Masala Chai", description: "Spiced Indian tea", price: 30, category: "Beverages" },
  { name: "Idly", description: "Soft steamed rice cakes served with sambar and chutney", price: 50, category: "Breakfast" },
  { name: "Masala Dosa", description: "Crispy rice crepe filled with spiced potato masala", price: 90, category: "Breakfast" },
  { name: "Plain Dosa", description: "Crispy rice and lentil crepe", price: 70, category: "Breakfast" },
  { name: "Gulab Jamun", description: "Sweet milk dumplings in sugar syrup", price: 50, category: "Desserts" },
  { name: "Payasam", description: "Traditional South Indian sweet dessert", price: 60, category: "Desserts" },
  { name: "Chapathi", description: "Soft whole wheat flatbread served with kurma", price: 70, category: "Main Course" },
  { name: "Chicken Biryani", description: "Aromatic basmati rice cooked with tender chicken and spices", price: 160, category: "Main Course" },
  { name: "Curd Rice", description: "Cooling yogurt rice tempered with mustard seeds", price: 70, category: "Main Course" },
  { name: "Meals", description: "Traditional South Indian thali with rice, sambar, rasam, and sides", price: 120, category: "Main Course" },
  { name: "Mutton Biryani", description: "Fragrant basmati rice with succulent mutton pieces", price: 180, category: "Main Course" },
  { name: "Vegetable Biryani", description: "Mixed vegetables cooked with spiced basmati rice", price: 140, category: "Main Course" }
];

router.get('/', (req, res) => {
  res.json(menuItems);
});

module.exports = router;