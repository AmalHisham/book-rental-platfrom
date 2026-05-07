const express = require('express');
const router = express.Router();
const { getAllBooks, getBookById, createBook, deleteBook } = require('./book.controller');
const { verifyToken, authorizeRoles } = require('../../middlewares/auth.middleware');

router.get('/', getAllBooks);
router.get('/:id', getBookById);
router.post('/', verifyToken, authorizeRoles('admin'), createBook);
router.delete('/:id', verifyToken, authorizeRoles('admin'), deleteBook);

module.exports = router;
