const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/auth.controller');
const middleware = require('../middleware/index.middleware');

router.post('/registerUser', ctrl.registerUser);
router.post('/loginUser', ctrl.loginUser);
router.post('/generateUserPassword', ctrl.generateUserPassword);
router.get('/loggedInUser', ctrl.loggedInUserData);

router.post("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ success: false });
        }

        res.clearCookie("av_session");

        res['userSessionData'] = {};
        res.json(
            { 
                resp: 1,
                msg: "Logout!"
            }
        );
    });
});

module.exports = router;