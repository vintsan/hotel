const { ADMIN_ROLE_NAME } = require('../constants');
const Role = require('../models/Role');

async function admin(req, res, next) {
  try {
    const roles = await Role.find().lean();
    const adminRole = roles.find((r) => r.name === ADMIN_ROLE_NAME);

    if (!adminRole || String(req.user.roleId) !== String(adminRole._id)) {
      return res.status(403).json({ error: 'Доступ запрещён' });
    }

    next();
  } catch (e) {
    return res.status(500).json({ error: 'Ошибка проверки роли' });
  }
}

module.exports = admin;
