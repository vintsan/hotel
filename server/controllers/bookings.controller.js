const Booking = require('../models/Booking');
const Room = require('../models/Room');

async function getUserBookings(userId) {
  const bookings = await Booking.find({ user: userId })
    .populate('room')
    .sort({ created_at: -1 })
    .lean();
  return bookings;
}

async function getAllBookings() {
  const bookings = await Booking.find()
    .populate('room')
    .populate('user', 'login')
    .sort({ created_at: -1 })
    .lean();
  return bookings;
}

async function createBooking(data) {
  const room = await Room.findById(data.room);

  if (!room) {
    throw new Error('Номер не найден');
  }

  if (room.status !== 'свободен') {
    throw new Error('Номер недоступен для бронирования');
  }

  const booking = await Booking.create(data);

  await Room.findByIdAndUpdate(data.room, { status: 'забронирован' });

  return booking;
}

async function cancelBooking(id, userId) {
  const booking = await Booking.findById(id);

  if (!booking) {
    throw new Error('Бронь не найдена');
  }

  if (String(booking.user) !== String(userId)) {
    throw new Error('Нельзя отменить чужую бронь');
  }

  booking.status = 'отменена';
  await booking.save();

  await Room.findByIdAndUpdate(booking.room, { status: 'свободен' });

  return booking;
}

async function deleteBooking(id) {
  const booking = await Booking.findByIdAndDelete(id);

  if (booking) {
    await Room.findByIdAndUpdate(booking.room, { status: 'свободен' });
  }
}

module.exports = {
  getUserBookings,
  getAllBookings,
  createBooking,
  cancelBooking,
  deleteBooking,
};
