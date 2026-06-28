const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/user.controller');
const middleware = require('../middleware/index.middleware');


router.get('/getAll', 
    // middleware.Auth.isAdminCheck(), 
    ctrl.getAllUser
);
router.delete('/delete',
    middleware.Auth.isAdminCheck(),
    // middleware.ApiAccessConfig(apiId),
    ctrl.deleteUser
);

module.exports = router;