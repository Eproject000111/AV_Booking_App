const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/permission.controller');
const middleware = require('../middleware/index.middleware');


router.post('/add', 
    // middleware.Auth.isAdminCheck(), 
    ctrl.addPerm
);
router.get('/get',
    // middleware.ApiAccessConfig(apiId),
    ctrl.getPerm
);


router.post('/addRoleHasPerm', 
    // middleware.Auth.isAdminCheck(), 
    ctrl.addRoleHasPerm
);
router.get('/getRoleHasPerm',
    // middleware.ApiAccessConfig(apiId),
    ctrl.getRoleHasPerm
);

module.exports = router;