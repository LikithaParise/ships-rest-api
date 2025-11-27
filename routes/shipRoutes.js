const express = require('express');
const router = express.Router();
const {
  getAllShips,
  getShipById,
  createShip,
  updateShip,
  deleteShip
} = require('../controllers/shipController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.get('/ships', getAllShips);
router.get('/ships/:id', getShipById);

// Protected routes (require authentication)
router.post('/ships', protect, createShip);
router.put('/ships/:id', protect, updateShip);
router.delete('/ships/:id', protect, deleteShip);

module.exports = router;
