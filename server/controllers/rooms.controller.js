const Room = require('../models/Room');

async function getRooms(filters = {}) {
  const query = {};

  if (filters.category) {
    query.category = filters.category;
  }

  if (filters.status) {
    query.status = filters.status;
  }

  if (filters.maxPrice) {
    query.price = { $lte: Number(filters.maxPrice) };
  }

  if (filters.minGuests) {
    query.maxGuests = { $gte: Number(filters.minGuests) };
  }

  if (filters.search) {
    query.name = { $regex: filters.search, $options: 'i' };
  }

  const rooms = await Room.find(query).lean();
  return rooms;
}

async function getRoom(id) {
  const room = await Room.findById(id).lean();
  return room;
}

async function createRoom(data) {
  const room = await Room.create(data);
  return room;
}

async function updateRoom(id, data) {
  const room = await Room.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  return room;
}

async function deleteRoom(id) {
  await Room.findByIdAndDelete(id);
}

module.exports = { getRooms, getRoom, createRoom, updateRoom, deleteRoom };
