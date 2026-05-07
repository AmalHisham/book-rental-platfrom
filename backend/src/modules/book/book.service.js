const Book = require('./book.model');
const AppError = require('../../utils/AppError');

const getAll = async (genre) => {
  const filter = { isDeleted: false };
  if (genre) filter.genre = genre;
  return await Book.find(filter);
};

const getById = async (id) => {
  const book = await Book.findOne({ _id: id, isDeleted: false });
  if (!book) throw new AppError('Book not found', 404);
  return book;
};

const create = async (data) => {
  return await Book.create(data);
};

const softDelete = async (id) => {
  const book = await Book.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { isDeleted: true },
    { returnDocument: 'after' }
  );
  if (!book) throw new AppError('Book not found', 404);
  return book;
};

module.exports = { getAll, getById, create, softDelete };
