const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const {
  getAllUsers,
  getAllVendors,
  getAllProducts,
  deleteAnyProduct
} = require('../controllers/admin.controller');

router.use(authenticate, authorize('ADMIN'));

router.get('/users', getAllUsers);
router.get('/vendors', getAllVendors);
router.get('/products', getAllProducts);
router.delete('/products/:id', deleteAnyProduct);

module.exports = router;