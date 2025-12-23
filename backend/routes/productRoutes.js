const express = require('express');
const router = express.Router();
const { getProducts, getProductById } = require('../controllers/productController');

// /api/products par request aayegi toh yeh chalega
router.route('/').get(getProducts);

// /api/products/:id par request aayegi toh yeh chalega
router.route('/:id').get(getProductById);

module.exports = router;