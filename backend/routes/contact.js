const express = require('express');
const router = express.Router();
const { submitContact, getMessages, markAsRead } = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validation');

router.post('/', validate({
  body: {
    name: { required: true, minLength: 2, maxLength: 100 },
    email: { required: true, type: 'email' },
    subject: { required: true, minLength: 3, maxLength: 200 },
    message: { required: true, minLength: 10, maxLength: 5000 }
  }
}), submitContact);

router.get('/', protect, authorize('admin'), getMessages);
router.patch('/:id/read', protect, authorize('admin'), markAsRead);

module.exports = router;
