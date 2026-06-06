const express = require('express');
const router = express.Router();
const { register, login, logout, getMe, updatePassword } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validation');

router.post('/register', validate({
  body: {
    name: { required: true, minLength: 2, maxLength: 50 },
    email: { required: true, type: 'email' },
    password: { required: true, minLength: 6 }
  }
}), register);

router.post('/login', validate({
  body: {
    email: { required: true },
    password: { required: true }
  }
}), login);

router.post('/logout', logout);
router.get('/me', protect, getMe);
router.patch('/update-password', protect, updatePassword);

module.exports = router;
