const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/dashboard.controller');
const middleware = require('../middleware/index.middleware');

router.get('/analytics', 
    // middleware.Auth.isAdminCheck(), 
    ctrl.dashboardAnalytics
);

module.exports = router;