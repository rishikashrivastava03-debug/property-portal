import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-indigo text-cream sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl font-700 tracking-tight">
          Property Portal
        </Link>

        <div className="flex items-center gap-6 font-body text-sm">
          <Link to="/" className="hover:text-teal transition-colors">
            Search
          </Link>

          {/* Admins get a dashboard link; regular users get "My Account" */}
          {user?.role === 'admin' && (
            <Link to="/admin" className="hover:text-amber transition-colors">
              Admin Dashboard
            </Link>
          )}
          {user && user.role !== 'admin' && (
            <Link to="/dashboard" className="hover:text-teal transition-colors">
              My Account
            </Link>
          )}

          {user ? (
            <button
              onClick={handleLogout}
              className="bg-coral text-cream px-4 py-1.5 rounded-md hover:opacity-90 transition-opacity"
            >
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="hover:text-teal transition-colors">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-teal text-indigo font-600 px-4 py-1.5 rounded-md hover:opacity-90 transition-opacity"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
