const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/userRole.controller');
const middleware = require('../middleware/index.middleware');


router.get('/get', 
    // middleware.Auth.isAdminCheck(), 
    ctrl.getRole
);
router.post('/add',
    // middleware.ApiAccessConfig(apiId),
    ctrl.AddRole
);

module.exports = router;