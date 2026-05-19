const { Router } = require('express');
const { registerUser, loginUser, getMe } = require('../controllers/auth.controller');
const auth = require('../middlewares/auth');

const router = Router();

router.post('/register', async (req, res) => {
  try {
    const { login, password } = req.body;

    if (!login || !login.trim()) {
      return res.status(400).json({ error: 'Логин обязателен для заполнения' });
    }

    if (!password || !password.trim()) {
      return res.status(400).json({ error: 'Пароль обязателен для заполнения' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Пароль должен быть не менее 6 символов' });
    }

    const user = await registerUser(login.trim(), password);

    const jwt = require('jsonwebtoken');
    const { JWT_SECRET, USER_ROLE_NAME } = require('../constants');
    const Role = require('../models/Role');
    const userRole = await Role.findOne({ name: USER_ROLE_NAME });

    const token = jwt.sign(
      { id: user._id, login: user.login, roleId: userRole._id.toString() },
      JWT_SECRET,
      { expiresIn: '30d' },
    );

    res.cookie('token', token, { httpOnly: true });
    res.json({ message: 'Успешная регистрация' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { login, password } = req.body;

    if (!login || !password) {
      return res.status(400).json({ error: 'Заполните все поля' });
    }

    const token = await loginUser(login, password);

    res.cookie('token', token, { httpOnly: true });
    res.json({ message: 'Успешный вход' });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.get('/me', auth, async (req, res) => {
  try {
    const user = await getMe(req.user.id);
    res.json(user);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.post('/logout', (req, res) => {
  res.cookie('token', '', { httpOnly: true });
  res.json({ message: 'Выход выполнен' });
});

module.exports = router;
