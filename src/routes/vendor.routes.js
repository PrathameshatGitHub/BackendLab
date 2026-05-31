const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const { upload } = require('../middleware/upload');
const {
  createProduct,
  getMyProducts,
  updateProduct,
  deleteProduct
} = require('../controllers/vendor.controller');

router.use(authenticate, authorize('VENDOR', 'ADMIN'));

router.post('/products', upload.single('image'), createProduct);
router.get('/products', getMyProducts);
router.put('/products/:id', upload.single('image'), updateProduct);
router.delete('/products/:id', deleteProduct);

module.exports = router;