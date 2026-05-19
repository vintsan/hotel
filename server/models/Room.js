const mongoose = require('mongoose');

const RoomSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['Одноместный', 'Двухместный', 'Люкс'],
  },
  maxGuests: {
    type: Number,
    required: true,
  },
  image_url: {
    type: String,
    default: '',
  },
  status: {
    type: String,
    default: 'свободен',
    enum: ['свободен', 'забронирован', 'на уборке'],
  },
});

const Room = mongoose.model('Room', RoomSchema);

module.exports = Room;
