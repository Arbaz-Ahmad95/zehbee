const express = require('express');
const router = express.Router();
const { authAdmin, logoutAdmin, getAdminProfile } = require('../controllers/admin/authController');
const { protectAdmin } = require('../middlewares/authMiddleware');

router.post('/login', authAdmin);
router.post('/logout', logoutAdmin);
router.get('/profile', protectAdmin, getAdminProfile);

module.exports = router;
