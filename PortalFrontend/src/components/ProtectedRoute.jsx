import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Wrap any page that needs login (and optionally a specific role) with this.
// Note: this only controls what the UI *shows*. The real security check
// always happens on the backend (protect/adminOnly middleware) — never trust
// the frontend alone, since anyone can open devtools and bypass this.
export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" replace />;

  return children;
}
