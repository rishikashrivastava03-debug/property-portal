import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the browser's default full-page form reload
    setError('');
    try {
      const data = await login(email, password);
      // Send admins straight to their dashboard, everyone else to the home search page
      navigate(data.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <div className="bg-white rounded-xl shadow-sm border border-black/5 p-8">
        <h1 className="font-display font-700 text-3xl text-indigo mb-1">Welcome back</h1>
        <p className="text-charcoal/60 text-sm mb-6">Log in to search and manage your properties.</p>

        {error && (
          <div className="bg-coral/10 text-coral text-sm px-4 py-2 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-500 text-charcoal/70">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-4 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal"
            />
          </div>
          <div>
            <label className="text-sm font-500 text-charcoal/70">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-4 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-teal"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo text-cream font-600 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}
