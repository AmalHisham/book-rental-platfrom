import { useState } from 'react';
import { useBooks, useCreateBook, useDeleteBook } from '../hooks/bookQueries';

const GENRES = ['Fiction', 'Non-Fiction', 'Science', 'History', 'Fantasy', 'Biography'];

function AdminBooksPage() {
  const { data, isLoading, isError } = useBooks('');
  const createBook = useCreateBook();
  const deleteBook = useDeleteBook();

  const [form, setForm] = useState({
    title: '',
    author: '',
    genre: '',
    pricePerDay: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createBook.mutate(
      { ...form, pricePerDay: Number(form.pricePerDay) },
      {
        onSuccess: () => setForm({ title: '', author: '', genre: '', pricePerDay: '' }),
      }
    );
  };

  const handleDelete = (id) => {
    deleteBook.mutate(id);
  };

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Failed to load books.</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Admin — Manage Books</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md mb-10">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          className="border px-3 py-2 rounded"
          required
        />
        <input
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="Author"
          className="border px-3 py-2 rounded"
          required
        />
        <select
          name="genre"
          value={form.genre}
          onChange={handleChange}
          className="border px-3 py-2 rounded"
          required
        >
          <option value="">Select genre</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <input
          name="pricePerDay"
          value={form.pricePerDay}
          onChange={handleChange}
          placeholder="Price per day"
          type="number"
          className="border px-3 py-2 rounded"
          required
        />
        <button
          type="submit"
          disabled={createBook.isPending}
          className="px-4 py-2 bg-black text-white rounded"
        >
          {createBook.isPending ? 'Adding...' : 'Add Book'}
        </button>
      </form>

      <div className="flex flex-col gap-3">
        {data.books.map((book) => (
          <div key={book._id} className="border rounded p-4 flex justify-between items-center">
            <div>
              <p className="font-semibold">{book.title}</p>
              <p className="text-sm text-gray-500">{book.author} — {book.genre}</p>
            </div>
            <button
              onClick={() => handleDelete(book._id)}
              disabled={deleteBook.isPending}
              className="px-3 py-1 bg-red-600 text-white rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminBooksPage;
