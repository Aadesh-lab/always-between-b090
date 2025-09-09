const express = require('express');
const { getHealthStatus, getSimpleHealth } = require('../controllers/healthController');

const router = express.Router();

/**
 * @route   GET /api/health
 * @desc    Get API health status
 * @access  Public
 */
router.get('/', getHealthStatus);

/**
 * @route   GET /api/health/simple
 * @desc    Get simple health check
 * @access  Public
 */
router.get('/simple', getSimpleHealth);

module.exports = router;