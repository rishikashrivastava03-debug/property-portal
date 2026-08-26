const express = require('express');
const router = express.Router();
const {
  getProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} = require('../controllers/propertyController');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes — anyone (even logged out) can browse/search properties
router.get('/', getProperties);
router.get('/:id', getPropertyById);

// Admin-only routes — must be logged in AND have role 'admin'
// upload.fields() processes multiple files from the form fields named "platDocument" and "propertyPhoto"
router.post(
  '/',
  protect,
  adminOnly,
  upload.fields([
    { name: 'platDocument', maxCount: 1 },
    { name: 'propertyPhoto', maxCount: 1 },
  ]),
  createProperty
);
router.put(
  '/:id',
  protect,
  adminOnly,
  upload.fields([
    { name: 'platDocument', maxCount: 1 },
    { name: 'propertyPhoto', maxCount: 1 },
  ]),
  updateProperty
);
router.delete('/:id', protect, adminOnly, deleteProperty);

module.exports = router;
