const express = require('express');
const { body } = require('express-validator');
const Lead = require('../models/Lead');
const { handleValidationErrors } = require('../middleware/validate');
const router = express.Router();

// Validation rules
const contactValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail(),
  
  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required')
    .matches(/^[6-9]\d{9}$/).withMessage('Please provide a valid 10-digit Indian mobile number'),
  
  body('service')
    .trim()
    .notEmpty().withMessage('Please select a service'),
  
  body('message')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Message cannot exceed 500 characters')
];

// POST /api/contact — Submit a new lead
router.post('/', contactValidation, handleValidationErrors, async (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body;

    const lead = new Lead({
      name,
      email,
      phone,
      service,
      message: message || ''
    });

    await lead.save();

    console.log(`📩 New lead received: ${name} (${email}) — ${service}`);

    res.status(201).json({
      success: true,
      message: 'Thank you! We will contact you shortly.',
      data: {
        id: lead._id,
        name: lead.name,
        service: lead.service,
        createdAt: lead.createdAt
      }
    });
  } catch (err) {
    console.error('Error saving lead:', err.message);
    
    // Handle Mongoose validation errors
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => ({
        field: e.path,
        message: e.message
      }));
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again later.'
    });
  }
});

module.exports = router;
