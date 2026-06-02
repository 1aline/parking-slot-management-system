import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../services/AuthContext';

const RegisterPage = () => {
  const [form, setForm] = useState({
    username: '', email: '', password: '', confirmPassword: '', phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match');
    }
    if (form.password.length < 6) {
      return setError('Password must be at least 6 characters');
    }

    setLoading(true);
    try {
      await register({
        username: form.username,
        email: form.email,
        password: form.password,
        phone: form.phone
      });
      navigate('/login', { state: { message: 'Registration successful! Please sign in.' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-darkGrey-950 flex items-center justify-center">
      <div className="bg-darkGrey-900 p-8 rounded-lg shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-darkGrey-400">SmartPark</h1>
          <p className="text-darkGrey-300 text-sm mt-2">Create Account</p>
        </div>

        {error && (
          <div className="bg-red-900/30 border border-red-700 text-red-300 px-4 py-2 rounded mb-4 text-sm">{error}</div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm text-darkGrey-300 mb-1">Username</label>
            <input name="username" value={form.username} onChange={handleChange} className="w-full px-4 py-2 bg-darkGrey-800 border border-darkGrey-700 rounded text-white focus:outline-none focus:border-darkGrey-400" placeholder="Choose a username" required />
          </div>
          <div>
            <label className="block text-sm text-darkGrey-300 mb-1">Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full px-4 py-2 bg-darkGrey-800 border border-darkGrey-700 rounded text-white focus:outline-none focus:border-darkGrey-400" placeholder="Enter your email" required />
          </div>
          <div>
            <label className="block text-sm text-darkGrey-300 mb-1">Phone (optional)</label>
            <input name="phone" value={form.phone} onChange={handleChange} className="w-full px-4 py-2 bg-darkGrey-800 border border-darkGrey-700 rounded text-white focus:outline-none focus:border-darkGrey-400" placeholder="Enter your phone" />
          </div>
          <div>
            <label className="block text-sm text-darkGrey-300 mb-1">Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} className="w-full px-4 py-2 bg-darkGrey-800 border border-darkGrey-700 rounded text-white focus:outline-none focus:border-darkGrey-400" placeholder="At least 6 characters" required />
          </div>
          <div>
            <label className="block text-sm text-darkGrey-300 mb-1">Confirm Password</label>
            <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className="w-full px-4 py-2 bg-darkGrey-800 border border-darkGrey-700 rounded text-white focus:outline-none focus:border-darkGrey-400" placeholder="Re-enter password" required />
          </div>

          <button type="submit" disabled={loading} className="w-full py-2 bg-darkGrey-600 text-white rounded hover:bg-darkGrey-500 transition-colors duration-200 disabled:opacity-50">
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-darkGrey-300">
          Already have an account? <Link to="/login" className="text-darkGrey-100 hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;