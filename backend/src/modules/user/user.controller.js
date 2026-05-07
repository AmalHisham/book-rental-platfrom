const catchAsync = require('../../utils/catchAsync');
const { registerSchema, loginSchema } = require('./user.validation');
const userService = require('./user.service');
const AppError = require('../../utils/AppError');

const register = catchAsync(async (req, res, next) => {
  const { error, value } = registerSchema.validate(req.body);
  if (error) throw new AppError(error.details[0].message, 400);

  const user = await userService.register(value.name, value.email, value.password);
  res.status(201).json({ status: 'success', data: user });
});

const login = catchAsync(async (req, res, next) => {
  const { error, value } = loginSchema.validate(req.body);
  if (error) throw new AppError(error.details[0].message, 400);

  const data = await userService.login(value.email, value.password);
  res.status(200).json({ status: 'success', data });
});

const refreshToken = catchAsync(async (req, res, next) => {
  const { refreshToken } = req.body;
  if (!refreshToken) throw new AppError('Refresh token is required', 400);

  const data = await userService.refreshToken(refreshToken);
  res.status(200).json({ status: 'success', data });
});

const logout = catchAsync(async (req, res, next) => {
  await userService.logout(req.user.id);
  res.status(200).json({ status: 'success', message: 'Logged out' });
});

module.exports = { register, login, refreshToken, logout };
