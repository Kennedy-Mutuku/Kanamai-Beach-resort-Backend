const express = require('express');
const router = express.Router();
const { getBookings, createBooking, getBookingById, updateBooking, deleteBooking, markAsRead, getMyBookings } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

router.get('/mine', protect, getMyBookings);

router.route('/')
    .get(protect, getBookings)
    .post(protect, createBooking);

router.route('/:id')
    .get(protect, getBookingById)
    .put(protect, updateBooking)
    .delete(protect, deleteBooking);

router.put('/:id/read', protect, markAsRead);

module.exports = router;
