const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./user.model');
const AppError = require('../../utils/AppError');

const register = async (name, email, password) => {
  const existing = await User.findOne({ email, isDeleted: false });
  if (existing) throw new AppError('Email already in use', 400);

  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashed });

  return { id: user._id, name: user.name, email: user.email, role: user.role };
};

const login = async (email, password) => {
  const user = await User.findOne({ email, isDeleted: false });
  if (!user) throw new AppError('Invalid email or password', 401);

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new AppError('Invalid email or password', 401);

  const accessToken = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );

  const refreshToken = jwt.sign(
    { id: user._id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '15d' }
  );

  user.refreshToken = refreshToken;
  await user.save();

  return { accessToken, refreshToken, user: { id: user._id, name: user.name, email: user.email, role: user.role } };
};

const refreshToken = async (token) => {
  const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  const user = await User.findOne({ _id: decoded.id, refreshToken: token, isDeleted: false });
  if (!user) throw new AppError('Invalid refresh token', 401);

  const accessToken = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );

  return { accessToken };
};

const logout = async (userId) => {
  await User.findByIdAndUpdate(userId, { refreshToken: null }, { returnDocument: 'after' });
};

module.exports = { register, login, refreshToken, logout };
