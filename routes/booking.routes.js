const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/booking.controller');
const middleware = require('../middleware/index.middleware');

router.post('/addBookingType', 
    // middleware.Auth.isAdminCheck(), 
    ctrl.addBooking
);
router.post('/addUserBooking', 
    // middleware.Auth.isAdminCheck(), 
    ctrl.userHasBooking
);
/* router.get('/getBookingType',
    // middleware.Auth.isAdminCheck(),
    ctrl.getUserBookingList
); */
router.get('/getUserHasBooking',
    // middleware.Auth.isAdminCheck(),
    ctrl.getUserBookingList
);

router.get('/delete',
    // middleware.Auth.isAdminCheck(),
    ctrl.deleteBooking
);

module.exports = router;