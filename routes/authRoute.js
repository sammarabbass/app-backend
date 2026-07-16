
const express = require('express');
const { signUp, login,profile, getProfile, roleCheck, changePassword } = require('../controllers/authController');
const { IsAdmin, protect, getAdmin } = require('../middleware/auth');
const router = express.Router();


router.post('/signup', signUp)
router.post('/login', login)
router.get('/profiles',getProfile)
// router.get("/admin",protect,IsAdmin,roleCheck)
router.get('/admin',protect,getAdmin,roleCheck)
router.put('/changepassword',protect,changePassword)

module.exports = router;