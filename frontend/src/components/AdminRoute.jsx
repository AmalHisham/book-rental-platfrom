import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../store';

export default function AdminRoute() {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!user || user.role !== 'admin') {
    return <Navigate to="/books" replace />;
  }

  return <Outlet />;
}
