import { useParams, useNavigate } from 'react-router-dom';
import { useBookById } from '../hooks/bookQueries';

function BookDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, isError } = useBookById(id);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Failed to load book.</p>;

  const book = data.book;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-2">{book.title}</h1>
      <p className="text-gray-500 mb-1">by {book.author}</p>
      <p className="mb-1">Genre: {book.genre}</p>
      <p className="mb-6 font-medium">₹{book.pricePerDay} / day</p>
      <button
        onClick={() => navigate(`/rent/${book._id}`)}
        className="px-4 py-2 bg-black text-white rounded"
      >
        Rent this Book
      </button>
    </div>
  );
}

export default BookDetailsPage;
