import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

export function ProtectedRoute() {
  const username = useAppStore((state) => state.username);
  const location = useLocation();

  if (!username) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
