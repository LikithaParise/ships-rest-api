const shipModel = require('../models/shipModel');
const { validateShipData } = require('../validators/shipValidator');

// @desc    Get all ships
// @route   GET /api/ships
// @access  Public
const getAllShips = (req, res) => {
  try {
    const ships = shipModel.getAll();
    res.status(200).json({
      success: true,
      count: ships.length,
      data: ships
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching ships',
      error: error.message
    });
  }
};

// @desc    Get single ship by ID
// @route   GET /api/ships/:id
// @access  Public
const getShipById = (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ID
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        message: 'Invalid ship ID'
      });
    }

    const ship = shipModel.getById(id);
    
    if (!ship) {
      return res.status(404).json({
        success: false,
        message: `Ship not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      data: ship
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching ship',
      error: error.message
    });
  }
};

// @desc    Create new ship
// @route   POST /api/ships
// @access  Private (requires authentication)
const createShip = (req, res) => {
  try {
    const shipData = req.body;

    // Validate ship data
    const validation = validateShipData(shipData, false);
    
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors
      });
    }

    // Create ship
    const newShip = shipModel.create(shipData);

    res.status(201).json({
      success: true,
      message: 'Ship created successfully',
      data: newShip
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while creating ship',
      error: error.message
    });
  }
};

// @desc    Update ship by ID
// @route   PUT /api/ships/:id
// @access  Private (requires authentication)
const updateShip = (req, res) => {
  try {
    const { id } = req.params;
    const shipData = req.body;

    // Validate ID
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        message: 'Invalid ship ID'
      });
    }

    // Check if ship exists
    const existingShip = shipModel.getById(id);
    if (!existingShip) {
      return res.status(404).json({
        success: false,
        message: `Ship not found with ID: ${id}`
      });
    }

    // Validate ship data (for updates)
    const validation = validateShipData(shipData, true);
    
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors
      });
    }

    // Update ship
    const updatedShip = shipModel.update(id, shipData);

    res.status(200).json({
      success: true,
      message: 'Ship updated successfully',
      data: updatedShip
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while updating ship',
      error: error.message
    });
  }
};

// @desc    Delete ship by ID
// @route   DELETE /api/ships/:id
// @access  Private (requires authentication)
const deleteShip = (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID
    if (!id || isNaN(parseInt(id))) {
      return res.status(400).json({
        success: false,
        message: 'Invalid ship ID'
      });
    }

    // Check if ship exists
    const existingShip = shipModel.getById(id);
    if (!existingShip) {
      return res.status(404).json({
        success: false,
        message: `Ship not found with ID: ${id}`
      });
    }

    // Delete ship
    const deleted = shipModel.delete(id);

    if (deleted) {
      res.status(200).json({
        success: true,
        message: 'Ship deleted successfully',
        deletedShipId: parseInt(id)
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to delete ship'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while deleting ship',
      error: error.message
    });
  }
};

module.exports = {
  getAllShips,
  getShipById,
  createShip,
  updateShip,
  deleteShip
};
