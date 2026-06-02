import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../services/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const successMessage = location.state?.message;

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/cars');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-darkGrey-950 flex items-center justify-center">
      <div className="bg-darkGrey-900 p-8 rounded-lg shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-darkGrey-400">SmartPark</h1>
          <p className="text-darkGrey-300 text-sm mt-2">Parking Management System</p>
        </div>

        {error && (
          <div className="bg-red-900/30 border border-red-700 text-red-300 px-4 py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}
        {successMessage && (
          <div className="bg-green-900/30 border border-green-700 text-green-300 px-4 py-2 rounded mb-4 text-sm">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm text-darkGrey-300 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 bg-darkGrey-800 border border-darkGrey-700 rounded text-white focus:outline-none focus:border-darkGrey-400"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-darkGrey-300 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 bg-darkGrey-800 border border-darkGrey-700 rounded text-white focus:outline-none focus:border-darkGrey-400"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-darkGrey-600 text-white rounded hover:bg-darkGrey-500 transition-colors duration-200 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-4 flex justify-between text-sm">
          <Link to="/register" className="text-darkGrey-300 hover:text-darkGrey-100">
            Create account
          </Link>
          <Link to="/forgot-password" className="text-darkGrey-300 hover:text-darkGrey-100">
            Forgot password?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;