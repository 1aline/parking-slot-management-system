import React, { useState, useEffect } from 'react';
import { slotAPI } from '../services/api';

const ParkingSlotForm = () => {
  const [form, setForm] = useState({ slotNumber: '', status: 'Available' });
  const [slots, setSlots] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => { loadSlots(); }, []);

  const loadSlots = async () => {
    try { const res = await slotAPI.getAll(); setSlots(res.data); }
    catch { setSlots([]); }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setLoading(true);
    try {
      await slotAPI.create(form);
      setMessage({ type: 'success', text: 'Parking slot added successfully!' });
      setForm({ slotNumber: '', status: 'Available' });
      loadSlots();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to add slot' });
    } finally { setLoading(false); }
  };

  const toggleStatus = async (slot) => {
    try {
      const newStatus = slot.status === 'Available' ? 'Occupied' : 'Available';
      await slotAPI.update(slot._id, { status: newStatus });
      loadSlots();
    } catch { }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-darkGrey-400 mb-6">Parking Slot Management</h1>

      <div className="bg-darkGrey-900 rounded-xl p-6 border border-darkGrey-700 mb-6">
        <h2 className="text-xl font-semibold text-white mb-4">Add Parking Slot</h2>
        {message.text && (
          <div className={`px-4 py-3 rounded-lg mb-4 text-sm ${message.type === 'success' ? 'bg-green-900/50 border border-green-500 text-green-200' : 'bg-red-900/50 border border-red-500 text-red-200'}`}>
            {message.text}
          </div>
        )}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-darkGrey-200 text-sm font-medium mb-2">Slot Number</label>
            <input type="text" name="slotNumber" value={form.slotNumber} onChange={handleChange}
              className="w-full px-4 py-3 bg-darkGrey-950 border border-darkGrey-700 rounded-lg text-white placeholder-darkGrey-400 focus:border-darkGrey-500 outline-none transition"
              placeholder="e.g. A01" required />
          </div>
          <div>
            <label className="block text-darkGrey-200 text-sm font-medium mb-2">Status</label>
            <select name="status" value={form.status} onChange={handleChange}
              className="w-full px-4 py-3 bg-darkGrey-950 border border-darkGrey-700 rounded-lg text-white focus:border-darkGrey-500 outline-none transition">
              <option value="Available">Available</option>
              <option value="Occupied">Occupied</option>
            </select>
          </div>
          <div className="flex items-end">
            <button type="submit" disabled={loading}
              className="w-full px-6 py-3 bg-darkGrey-600 hover:bg-darkGrey-500 text-white font-semibold rounded-lg transition disabled:opacity-50">
              {loading ? 'Adding...' : 'Add Slot'}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-darkGrey-900 rounded-xl p-6 border border-darkGrey-700">
        <h2 className="text-xl font-semibold text-white mb-4">Parking Slots</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {slots.length === 0 ? (
            <p className="col-span-full text-center text-darkGrey-400 py-8">No slots added yet</p>
          ) : slots.map((slot) => (
            <div key={slot._id}
              className={`p-4 rounded-xl border-2 text-center cursor-pointer transition-all duration-200 hover:scale-105 ${
                slot.status === 'Available'
                  ? 'bg-green-900/30 border-green-500 hover:bg-green-900/50'
                  : 'bg-red-900/30 border-red-500 hover:bg-red-900/50'
              }`}
              onClick={() => toggleStatus(slot)}>
              <p className="text-2xl font-bold text-white">{slot.slotNumber}</p>
              <p className="text-xs text-darkGrey-400 mt-1">{slot.slotId}</p>
              <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${
                slot.status === 'Available' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
              }`}>{slot.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ParkingSlotForm;
