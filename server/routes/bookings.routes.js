const { Router } = require('express');
const {
  getUserBookings,
  getAllBookings,
  createBooking,
  cancelBooking,
  deleteBooking,
} = require('../controllers/bookings.controller');
const auth = require('../middlewares/auth');
const admin = require('../middlewares/admin');

const router = Router();

router.get('/', auth, async (req, res) => {
  try {
    const bookings = await getUserBookings(req.user.id);
    res.json(bookings);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/all', auth, admin, async (req, res) => {
  try {
    const bookings = await getAllBookings();
    res.json(bookings);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { room, checkIn, checkOut, guests } = req.body;

    if (!room || !checkIn || !checkOut) {
      return res.status(400).json({ error: 'Заполните все поля' });
    }

    const booking = await createBooking({
      user: req.user.id,
      room,
      checkIn: new Date(checkIn),
      checkOut: new Date(checkOut),
      guests: guests || 1,
    });

    res.status(201).json(booking);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const booking = await cancelBooking(req.params.id, req.user.id);
    res.json({ message: 'Бронь отменена' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.delete('/:id/force', auth, admin, async (req, res) => {
  try {
    await deleteBooking(req.params.id);
    res.json({ message: 'Бронь удалена' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
