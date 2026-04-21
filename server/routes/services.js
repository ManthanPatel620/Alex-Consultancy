const express = require('express');
const Service = require('../models/Service');
const router = express.Router();

// GET /api/services — List all active services
router.get('/', async (req, res) => {
  try {
    const services = await Service.find({ isActive: true })
      .sort({ order: 1 })
      .select('-__v -createdAt -updatedAt');

    res.json({
      success: true,
      count: services.length,
      data: services
    });
  } catch (err) {
    console.error('Error fetching services:', err.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch services'
    });
  }
});

module.exports = router;
