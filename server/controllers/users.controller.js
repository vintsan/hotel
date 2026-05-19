const User = require('../models/User');
const Role = require('../models/Role');

async function getUsers() {
  const users = await User.find()
    .populate('role')
    .select('-password')
    .sort({ registered_at: -1 })
    .lean();
  return users;
}

async function getRoles() {
  const roles = await Role.find().lean();
  return roles;
}

async function updateUserRole(userId, roleId) {
  const user = await User.findByIdAndUpdate(
    userId,
    { role: roleId },
    { new: true },
  );
  return user;
}

async function deleteUser(userId) {
  await User.findByIdAndDelete(userId);
}

module.exports = { getUsers, getRoles, updateUserRole, deleteUser };
