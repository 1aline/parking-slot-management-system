import React, { useState, useEffect } from 'react';
import { recordAPI, slotAPI } from '../services/api';

const ParkingRecordForm = () => {
  const [form, setForm] = useState({ plateNumber: '', driverName: '', phoneNumber: '', slotNumber: '' });
  const [records, setRecords] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ plateNumber: '', driverName: '', phoneNumber: '', slotNumber: '' });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [recRes, slotRes] = await Promise.all([recordAPI.getAll(), slotAPI.getAvailable()]);
      setRecords(recRes.data || []);
      setAvailableSlots(Array.isArray(slotRes.data) ? slotRes.data : []);
    } catch (error) { 
      console.error('Error loading data:', error);
      setRecords([]); 
      setAvailableSlots([]);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setLoading(true);
    try {
      await recordAPI.create(form);
      setMessage({ type: 'success', text: 'Entry recorded successfully!' });
      setForm({ plateNumber: '', driverName: '', phoneNumber: '', slotNumber: '' });
      loadData();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to record entry' });
    } finally { setLoading(false); }
  };

  const startEdit = (record) => {
    setEditingId(record._id);
    setEditForm({ plateNumber: record.plateNumber, driverName: record.driverName, phoneNumber: record.phoneNumber, slotNumber: record.slotNumber });
  };

  const cancelEdit = () => { setEditingId(null); setEditForm({ plateNumber: '', driverName: '', phoneNumber: '', slotNumber: '' }); };

  const handleUpdate = async (id) => {
    try {
      await recordAPI.update(id, editForm);
      setMessage({ type: 'success', text: 'Record updated!' });
      cancelEdit();
      loadData();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Update failed' });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try {
      await recordAPI.delete(id);
      setMessage({ type: 'success', text: 'Record deleted!' });
      loadData();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Delete failed' });
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-darkGrey-400 mb-6">Parking Record Management</h1>

      <div className="bg-darkGrey-900 rounded-xl p-6 border border-darkGrey-700 mb-6">
        <h2 className="text-xl font-semibold text-white mb-4">Record Car Entry</h2>
        {message.text && (
          <div className={`px-4 py-3 rounded-lg mb-4 text-sm ${message.type === 'success' ? 'bg-green-900/50 border border-green-500 text-green-200' : 'bg-red-900/50 border border-red-500 text-red-200'}`}>
            {message.text}
          </div>
        )}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-darkGrey-200 text-sm font-medium mb-2">Plate Number</label>
            <input type="text" name="plateNumber" value={form.plateNumber} onChange={handleChange}
              className="w-full px-4 py-3 bg-darkGrey-950 border border-darkGrey-700 rounded-lg text-white placeholder-darkGrey-400 focus:border-darkGrey-500 outline-none transition"
              placeholder="e.g. RAB123A" required />
          </div>
          <div>
            <label className="block text-darkGrey-200 text-sm font-medium mb-2">Driver Name</label>
            <input type="text" name="driverName" value={form.driverName} onChange={handleChange}
              className="w-full px-4 py-3 bg-darkGrey-950 border border-darkGrey-700 rounded-lg text-white placeholder-darkGrey-400 focus:border-darkGrey-500 outline-none transition"
              placeholder="Driver name" required />
          </div>
          <div>
            <label className="block text-darkGrey-200 text-sm font-medium mb-2">Phone Number</label>
            <input type="text" name="phoneNumber" value={form.phoneNumber} onChange={handleChange}
              className="w-full px-4 py-3 bg-darkGrey-950 border border-darkGrey-700 rounded-lg text-white placeholder-darkGrey-400 focus:border-darkGrey-500 outline-none transition"
              placeholder="e.g. 0788123456" required />
          </div>
          <div>
            <label className="block text-darkGrey-200 text-sm font-medium mb-2">Slot Number</label>
            <select name="slotNumber" value={form.slotNumber} onChange={handleChange}
              className="w-full px-4 py-3 bg-darkGrey-950 border border-darkGrey-700 rounded-lg text-white focus:border-darkGrey-500 outline-none transition" required>
              <option value="">Select Available Slot</option>
              {availableSlots.map(s => <option key={s._id} value={s.slotNumber}>{s.slotNumber} - {s.slotId}</option>)}
            </select>
          </div>
          <div className="md:col-span-2 lg:col-span-4">
            <button type="submit" disabled={loading}
              className="px-6 py-3 bg-darkGrey-600 hover:bg-darkGrey-500 text-white font-semibold rounded-lg transition disabled:opacity-50">
              {loading ? 'Recording...' : 'Record Entry'}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-darkGrey-900 rounded-xl p-6 border border-darkGrey-700">
        <h2 className="text-xl font-semibold text-white mb-4">Parking Records</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-darkGrey-700">
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Record ID</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Plate</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Driver</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Phone</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Slot</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Entry</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Status</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.length === 0 ? (
                <tr><td colSpan="8" className="py-8 text-center text-darkGrey-400">No records found</td></tr>
              ) : records.map((record) => (
                <tr key={record._id} className="border-b border-darkGrey-800 hover:bg-darkGrey-800/50">
                  {editingId === record._id ? (
                    <>
                      <td className="py-3 px-4 text-darkGrey-400 text-sm">{record.recordId}</td>
                      <td className="py-3 px-4"><input type="text" value={editForm.plateNumber} onChange={(e) => setEditForm({ ...editForm, plateNumber: e.target.value })}
                        className="w-24 px-2 py-1 bg-darkGrey-950 border border-darkGrey-700 rounded text-white text-sm" /></td>
                      <td className="py-3 px-4"><input type="text" value={editForm.driverName} onChange={(e) => setEditForm({ ...editForm, driverName: e.target.value })}
                        className="w-24 px-2 py-1 bg-darkGrey-950 border border-darkGrey-700 rounded text-white text-sm" /></td>
                      <td className="py-3 px-4"><input type="text" value={editForm.phoneNumber} onChange={(e) => setEditForm({ ...editForm, phoneNumber: e.target.value })}
                        className="w-24 px-2 py-1 bg-darkGrey-950 border border-darkGrey-700 rounded text-white text-sm" /></td>
                      <td className="py-3 px-4"><input type="text" value={editForm.slotNumber} onChange={(e) => setEditForm({ ...editForm, slotNumber: e.target.value })}
                        className="w-16 px-2 py-1 bg-darkGrey-950 border border-darkGrey-700 rounded text-white text-sm" /></td>
                      <td className="py-3 px-4 text-darkGrey-200 text-sm">{new Date(record.entryTime).toLocaleString()}</td>
                      <td className="py-3 px-4"><span className={`px-2 py-1 rounded text-xs font-medium ${record.status === 'Active' ? 'bg-green-600' : 'bg-gray-600'} text-white`}>{record.status}</span></td>
                      <td className="py-3 px-4 flex gap-2">
                        <button onClick={() => handleUpdate(record._id)} className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-500">Save</button>
                        <button onClick={cancelEdit} className="px-3 py-1 bg-gray-600 text-white text-xs rounded hover:bg-gray-500">Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="py-3 px-4 text-darkGrey-400 text-sm">{record.recordId}</td>
                      <td className="py-3 px-4 text-white text-sm font-medium">{record.plateNumber}</td>
                      <td className="py-3 px-4 text-darkGrey-200 text-sm">{record.driverName}</td>
                      <td className="py-3 px-4 text-darkGrey-200 text-sm">{record.phoneNumber}</td>
                      <td className="py-3 px-4 text-white text-sm">{record.slotNumber}</td>
                      <td className="py-3 px-4 text-darkGrey-200 text-sm">{new Date(record.entryTime).toLocaleString()}</td>
                      <td className="py-3 px-4"><span className={`px-2 py-1 rounded text-xs font-medium ${record.status === 'Active' ? 'bg-green-600' : 'bg-gray-600'} text-white`}>{record.status}</span></td>
                      <td className="py-3 px-4 flex gap-2">
                        {record.status === 'Active' && (
                          <button onClick={() => startEdit(record)} className="px-3 py-1 bg-darkGrey-600 text-white text-xs rounded hover:bg-darkGrey-500">Edit</button>
                        )}
                        <button onClick={() => handleDelete(record._id)} className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-500">Delete</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ParkingRecordForm;
