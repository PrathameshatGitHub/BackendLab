const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const { placeOrder, getMyOrders, getOrderById } = require('../controllers/order.controller');

router.use(authenticate, authorize('USER', 'ADMIN'));

router.post('/', placeOrder);
router.get('/', getMyOrders);
router.get('/:id', getOrderById);

module.exports = router;