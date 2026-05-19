const { Router } = require('express');
const {
  getUsers,
  getRoles,
  updateUserRole,
  deleteUser,
} = require('../controllers/users.controller');
const auth = require('../middlewares/auth');
const admin = require('../middlewares/admin');

const router = Router();

router.get('/', auth, admin, async (req, res) => {
  try {
    const users = await getUsers();
    res.json(users);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/roles', auth, admin, async (req, res) => {
  try {
    const roles = await getRoles();
    res.json(roles);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.put('/:id/role', auth, admin, async (req, res) => {
  try {
    const user = await updateUserRole(req.params.id, req.body.roleId);

    if (!user) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    res.json({ message: 'Роль обновлена' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.delete('/:id', auth, admin, async (req, res) => {
  try {
    await deleteUser(req.params.id);
    res.json({ message: 'Пользователь удалён' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
