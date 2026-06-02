import React, { useState } from 'react';
import { authAPI } from '../services/api';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!email) return setError('Email is required');
    if (newPassword !== confirmPassword) return setError('Passwords do not match');
    if (newPassword.length < 6) return setError('Password must be at least 6 characters');

    setLoading(true);
    try {
      await authAPI.resetPassword(email, newPassword);
      setMessage('Password reset successful! You can now log in.');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Reset failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-darkGrey-950 flex items-center justify-center">
      <div className="bg-darkGrey-900 p-8 rounded-lg shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-darkGrey-400">SmartPark</h1>
          <p className="text-darkGrey-300 text-sm mt-2">Reset Password</p>
        </div>

        {error && (
          <div className="bg-red-900/30 border border-red-700 text-red-300 px-4 py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}
        {message && (
          <div className="bg-green-900/30 border border-green-700 text-green-300 px-4 py-2 rounded mb-4 text-sm">
            {message}
          </div>
        )}

        <form onSubmit={handleResetSubmit} className="space-y-5">
          <p className="text-darkGrey-300 text-sm">Enter your email and new password.</p>

          <div>
            <label className="block text-sm text-darkGrey-300 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 bg-darkGrey-800 border border-darkGrey-700 rounded text-white focus:outline-none focus:border-darkGrey-400"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-darkGrey-300 mb-1">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2 bg-darkGrey-800 border border-darkGrey-700 rounded text-white focus:outline-none focus:border-darkGrey-400"
              placeholder="At least 6 characters"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-darkGrey-300 mb-1">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 bg-darkGrey-800 border border-darkGrey-700 rounded text-white focus:outline-none focus:border-darkGrey-400"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-darkGrey-600 text-white rounded hover:bg-darkGrey-500 disabled:opacity-50"
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
