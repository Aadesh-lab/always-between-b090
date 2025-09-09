const getHealthStatus = async (req, res, next) => {
  try {
    const healthData = {
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      version: '1.0.0',
      database: {
        connected: false,
        status: 'checking'
      },
      memory: {
        used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
        unit: 'MB'
      }
    };

    // Check database connection
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState === 1) {
      healthData.database.connected = true;
      healthData.database.status = 'connected';
    } else {
      healthData.database.connected = false;
      healthData.database.status = 'disconnected';
    }

    res.status(200).json({
      success: true,
      data: healthData
    });
  } catch (error) {
    next(error);
  }
};

const getSimpleHealth = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: 'API is running',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getHealthStatus,
  getSimpleHealth
};