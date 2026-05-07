import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import LoginPage from './features/auth/components/LoginPage';
import RegisterPage from './features/auth/components/RegisterPage';
import BooksPage from './features/books/components/BooksPage';
import BookDetailsPage from './features/books/components/BookDetailsPage';
import AdminBooksPage from './features/books/components/AdminBooksPage';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected user routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/books" element={<BooksPage />} />
          <Route path="/books/:id" element={<BookDetailsPage />} />
          <Route path="/rent/:id" element={<div>Rent Page</div>} />
          <Route path="/my-orders" element={<div>My Orders Page</div>} />
        </Route>

        {/* Admin only routes */}
        <Route element={<AdminRoute />}>
          <Route path="/admin/books" element={<AdminBooksPage />} />
        </Route>

        {/* Default redirect */}
        <Route path="*" element={<Navigate to="/books" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
