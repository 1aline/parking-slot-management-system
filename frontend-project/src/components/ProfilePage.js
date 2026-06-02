import React, { useState, useEffect } from 'react';
import { useAuth } from '../services/AuthContext';
import { authAPI } from '../services/api';

const ProfilePage = () => {
  const { user, refreshUser, logout } = useAuth();
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setUsername(user.username || '');
      setPhone(user.phone || '');
    }
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setSaving(true);
    try {
      await authAPI.updateProfile({ username, phone });
      await refreshUser();
      setMessage('Profile updated');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-darkGrey-400 mb-6">My Profile</h2>

      <div className="bg-darkGrey-900 rounded-lg p-6 max-w-lg">
        {message && <div className="bg-green-900/30 border border-green-700 text-green-300 px-4 py-2 rounded mb-4 text-sm">{message}</div>}
        {error && <div className="bg-red-900/30 border border-red-700 text-red-300 px-4 py-2 rounded mb-4 text-sm">{error}</div>}

        <div className="mb-4">
          <label className="block text-sm text-darkGrey-300 mb-1">Email</label>
          <input value={user.email} disabled className="w-full px-4 py-2 bg-darkGrey-800 border border-darkGrey-700 rounded text-darkGrey-400" />
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm text-darkGrey-300 mb-1">Username</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-4 py-2 bg-darkGrey-800 border border-darkGrey-700 rounded text-white focus:outline-none focus:border-darkGrey-400" required />
          </div>
          <div>
            <label className="block text-sm text-darkGrey-300 mb-1">Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-4 py-2 bg-darkGrey-800 border border-darkGrey-700 rounded text-white focus:outline-none focus:border-darkGrey-400" />
          </div>

          <div className="pt-2">
            <button type="submit" disabled={saving} className="px-6 py-2 bg-darkGrey-600 text-white rounded hover:bg-darkGrey-500 transition-colors disabled:opacity-50">
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;