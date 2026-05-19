const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Role = require('../models/Role');
const { JWT_SECRET, USER_ROLE_NAME } = require('../constants');

async function registerUser(login, password) {
  const existingUser = await User.findOne({ login });

  if (existingUser) {
    throw new Error('Пользователь с таким логином уже существует');
  }

  const userRole = await Role.findOne({ name: USER_ROLE_NAME });

  if (!userRole) {
    throw new Error('Роль пользователя не найдена');
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await User.create({
    login,
    password: passwordHash,
    role: userRole._id,
  });

  return user;
}

async function loginUser(login, password) {
  const user = await User.findOne({ login }).populate('role');

  if (!user) {
    throw new Error('Пользователь не найден');
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error('Неверный пароль');
  }

  const token = jwt.sign(
    { id: user._id, login: user.login, roleId: user.role._id.toString() },
    JWT_SECRET,
    { expiresIn: '30d' },
  );

  return token;
}

async function getMe(userId) {
  const user = await User.findById(userId).populate('role').lean();

  if (!user) {
    throw new Error('Пользователь не найден');
  }

  return {
    id: user._id,
    login: user.login,
    role: user.role.name,
    roleId: user.role._id.toString(),
    registered_at: user.registered_at,
  };
}

module.exports = { registerUser, loginUser, getMe };
