const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { getAllProducts, getProductById } = require('../controllers/user.controller');

router.get('/products', getAllProducts);
router.get('/products/:id', getProductById);

module.exports = router;