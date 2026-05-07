const express = require('express');
const helmet = require('helmet');

const errorHandler = require('./middlewares/error.middleware');
const userRoutes = require('./modules/user/user.routes');
const bookRoutes = require('./modules/book/book.routes');

const app = express();

app.use(helmet());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Book Rental API is running' });
});

app.use('/api/auth', userRoutes);
app.use('/api/books', bookRoutes);


app.use(errorHandler);


module.exports = app;
