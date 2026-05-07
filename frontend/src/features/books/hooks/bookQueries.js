import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getBooks, getBookById, createBook, deleteBook } from '../utils/booksApi';

export const useBooks = (genre) => {
  return useQuery({
    queryKey: ['books', genre],
    queryFn: () => getBooks(genre),
  });
};

export const useBookById = (id) => {
  return useQuery({
    queryKey: ['books', id],
    queryFn: () => getBookById(id),
  });
};

export const useCreateBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });
};

export const useDeleteBook = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });
};
