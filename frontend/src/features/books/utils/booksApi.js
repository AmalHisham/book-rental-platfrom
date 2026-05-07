import axiosInstance from '../../../api/axiosInstance';

export const getBooks = async (genre) => {
  const params = genre ? { genre } : {};
  const response = await axiosInstance.get('/books', { params });
  return response.data;
};

export const getBookById = async (id) => {
  const response = await axiosInstance.get(`/books/${id}`);
  return response.data;
};

export const createBook = async (bookData) => {
  const response = await axiosInstance.post('/books', bookData);
  return response.data;
};

export const deleteBook = async (id) => {
  const response = await axiosInstance.delete(`/books/${id}`);
  return response.data;
};
