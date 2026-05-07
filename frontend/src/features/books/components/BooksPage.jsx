import { useState } from 'react';
import { useBooks } from '../hooks/bookQueries';
import { useNavigate } from 'react-router-dom';

const GENRES = ['Fiction', 'Non-Fiction', 'Science', 'History', 'Fantasy', 'Biography'];

function BooksPage() {
  const [selectedGenre, setSelectedGenre] = useState('');
  const { data, isLoading, isError } = useBooks(selectedGenre);
  const navigate = useNavigate();

  if (isLoading) return <p>Loading books...</p>;
  if (isError) return <p>Failed to load books.</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Books</h1>

      <div className="flex gap-2 mb-6 flex-wrap">
        <button
          onClick={() => setSelectedGenre('')}
          className={`px-3 py-1 rounded border ${selectedGenre === '' ? 'bg-black text-white' : ''}`}
        >
          All
        </button>
        {GENRES.map((genre) => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={`px-3 py-1 rounded border ${selectedGenre === genre ? 'bg-black text-white' : ''}`}
          >
            {genre}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.books.map((book) => (
          <div key={book._id} className="border rounded p-4 flex flex-col gap-2">
            <h2 className="text-lg font-semibold">{book.title}</h2>
            <p className="text-sm text-gray-500">{book.author}</p>
            <p className="text-sm">{book.genre}</p>
            <p className="font-medium">₹{book.pricePerDay} / day</p>
            <button
              onClick={() => navigate(`/books/${book._id}`)}
              className="mt-auto px-3 py-1 bg-black text-white rounded"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BooksPage;
