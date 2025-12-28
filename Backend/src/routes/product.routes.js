const express = require('express');
const router = express.Router();

const productController = require('../controllers/product.controller');
const { protect, adminOnly } = require('../middlewares/auth.middleware');

// Public routes
router.get('/', productController.getAllProducts);
router.get('/search', productController.searchProducts);

// Protected routes
router.post('/', protect, adminOnly, productController.createProduct);
router.put('/:id', protect, adminOnly, productController.updateProduct);
router.delete('/:id', protect, adminOnly, productController.deleteProduct);
router.post('/:id/amount', productController.calculateAmount);

router.post('/:id/purchase', protect, productController.purchaseProduct);
router.post('/:id/restock', protect, adminOnly, productController.restockProduct);

module.exports = router;
