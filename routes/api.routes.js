const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/api.controller');
const apiConfig = require('../middleware/ApiConfigAndAccessCheck.middleware');


router.post('/add', ctrl.addApiList);
router.post('/delete', ctrl.deleteApiList);

module.exports = router;