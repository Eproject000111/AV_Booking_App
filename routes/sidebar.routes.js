const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/sidebar.controller');
const middleware = require('../middleware/index.middleware');


router.post('/addList', middleware.Auth.isAdminCheck(), ctrl.addSidebarTab);
router.get('/getList', ctrl.getSidebarTabs);
router.delete('/delete',middleware.Auth.isAdminCheck(), ctrl.deleteSidebarTabs);

module.exports = router;