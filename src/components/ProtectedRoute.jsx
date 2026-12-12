import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../AuthContext';

/** Redirects to /login (remembering where the user wanted to go) when signed out. */
export default function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  }
  return children;
}
