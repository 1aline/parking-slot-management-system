import React, { useState, useEffect } from 'react';
import { carAPI } from '../services/api';

const CarForm = () => {
  const [form, setForm] = useState({ plateNumber: '', driverName: '', phoneNumber: '' });
  const [cars, setCars] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => { loadCars(); }, []);

  const loadCars = async () => {
    try {
      const res = await carAPI.getAll();
      setCars(res.data);
    } catch { setCars([]); }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setLoading(true);
    try {
      await carAPI.create(form);
      setMessage({ type: 'success', text: 'Car registered successfully!' });
      setForm({ plateNumber: '', driverName: '', phoneNumber: '' });
      loadCars();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to register car' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-darkGrey-400 mb-6">Car Management</h1>

      <div className="bg-darkGrey-900 rounded-xl p-6 border border-darkGrey-700 mb-6">
        <h2 className="text-xl font-semibold text-white mb-4">Register New Car</h2>
        {message.text && (
          <div className={`px-4 py-3 rounded-lg mb-4 text-sm ${message.type === 'success' ? 'bg-green-900/50 border border-green-500 text-green-200' : 'bg-red-900/50 border border-red-500 text-red-200'}`}>
            {message.text}
          </div>
        )}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              placeholder="Driver full name" required />
          </div>
          <div>
            <label className="block text-darkGrey-200 text-sm font-medium mb-2">Phone Number</label>
            <input type="text" name="phoneNumber" value={form.phoneNumber} onChange={handleChange}
              className="w-full px-4 py-3 bg-darkGrey-950 border border-darkGrey-700 rounded-lg text-white placeholder-darkGrey-400 focus:border-darkGrey-500 outline-none transition"
              placeholder="e.g. 0788123456" required />
          </div>
          <div className="md:col-span-3">
            <button type="submit" disabled={loading}
              className="px-6 py-3 bg-darkGrey-600 hover:bg-darkGrey-500 text-white font-semibold rounded-lg transition disabled:opacity-50">
              {loading ? 'Registering...' : 'Register Car'}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-darkGrey-900 rounded-xl p-6 border border-darkGrey-700">
        <h2 className="text-xl font-semibold text-white mb-4">Registered Cars</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-darkGrey-700">
                <th className="py-3 px-4 text-darkGrey-300 font-medium text-sm">Car ID</th>
                <th className="py-3 px-4 text-darkGrey-300 font-medium text-sm">Plate Number</th>
                <th className="py-3 px-4 text-darkGrey-300 font-medium text-sm">Driver Name</th>
                <th className="py-3 px-4 text-darkGrey-300 font-medium text-sm">Phone Number</th>
                <th className="py-3 px-4 text-darkGrey-300 font-medium text-sm">Registered</th>
              </tr>
            </thead>
            <tbody>
              {cars.length === 0 ? (
                <tr><td colSpan="5" className="py-8 text-center text-darkGrey-400">No cars registered yet</td></tr>
              ) : cars.map((car) => (
                <tr key={car._id} className="border-b border-darkGrey-800 hover:bg-darkGrey-800/50">
                  <td className="py-3 px-4 text-white text-sm">{car.carId}</td>
                  <td className="py-3 px-4 text-white text-sm font-medium">{car.plateNumber}</td>
                  <td className="py-3 px-4 text-darkGrey-200 text-sm">{car.driverName}</td>
                  <td className="py-3 px-4 text-darkGrey-200 text-sm">{car.phoneNumber}</td>
                  <td className="py-3 px-4 text-darkGrey-400 text-sm">{new Date(car.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CarForm;
