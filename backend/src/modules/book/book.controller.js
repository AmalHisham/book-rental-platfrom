const catchAsync = require('../../utils/catchAsync');
const { createBookSchema, bookIdSchema, genreQuerySchema } = require('./book.validation');
const bookService = require('./book.service');
const AppError = require('../../utils/AppError');

const getAllBooks = catchAsync(async (req, res) => {
  const { error, value } = genreQuerySchema.validate(req.query);
  if (error) throw new AppError(error.details[0].message, 400);

  const books = await bookService.getAll(value.genre);
  res.status(200).json({ status: 'success', data: books });
});

const getBookById = catchAsync(async (req, res) => {
  const { error, value } = bookIdSchema.validate(req.params);
  if (error) throw new AppError(error.details[0].message, 400);

  const book = await bookService.getById(value.id);
  res.status(200).json({ status: 'success', data: book });
});

const createBook = catchAsync(async (req, res) => {
  const { error, value } = createBookSchema.validate(req.body);
  if (error) throw new AppError(error.details[0].message, 400);

  const book = await bookService.create(value);
  res.status(201).json({ status: 'success', data: book });
});

const deleteBook = catchAsync(async (req, res) => {
  const { error, value } = bookIdSchema.validate(req.params);
  if (error) throw new AppError(error.details[0].message, 400);

  await bookService.softDelete(value.id);
  res.status(200).json({ status: 'success', message: 'Book deleted' });
});

module.exports = { getAllBooks, getBookById, createBook, deleteBook };
