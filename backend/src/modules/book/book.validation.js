const Joi = require('joi');

const createBookSchema = Joi.object({
  title: Joi.string().required(),
  author: Joi.string().required(),
  genre: Joi.string().required(),
  pricePerDay: Joi.number().positive().required(),
});

const bookIdSchema = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

const genreQuerySchema = Joi.object({
  genre: Joi.string().optional(),
});

module.exports = { createBookSchema, bookIdSchema, genreQuerySchema };
