const { Router } = require('express');
const {
  getRooms,
  getRoom,
  createRoom,
  updateRoom,
  deleteRoom,
} = require('../controllers/rooms.controller');
const auth = require('../middlewares/auth');
const admin = require('../middlewares/admin');

const router = Router();

router.get('/', async (req, res) => {
  try {
    const rooms = await getRooms(req.query);
    res.json(rooms);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const room = await getRoom(req.params.id);

    if (!room) {
      return res.status(404).json({ error: 'Номер не найден' });
    }

    res.json(room);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post('/', auth, admin, async (req, res) => {
  try {
    const room = await createRoom(req.body);
    res.status(201).json(room);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.put('/:id', auth, admin, async (req, res) => {
  try {
    const room = await updateRoom(req.params.id, req.body);

    if (!room) {
      return res.status(404).json({ error: 'Номер не найден' });
    }

    res.json(room);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.delete('/:id', auth, admin, async (req, res) => {
  try {
    await deleteRoom(req.params.id);
    res.json({ message: 'Номер удалён' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
