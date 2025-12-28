const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settings.controller');
const { protect, adminOnly } = require('../middlewares/auth.middleware');

// Public: Get settings (for UI placeholders)
router.get('/', settingsController.getSettings);

// Protected: Update settings (Admin only)
router.put('/', protect, adminOnly, settingsController.updateSettings);

module.exports = router;
