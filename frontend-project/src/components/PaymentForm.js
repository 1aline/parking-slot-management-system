import React, { useState, useEffect } from 'react';
import { paymentAPI, recordAPI } from '../services/api';

const HOURLY_RATE = 500;

const PaymentForm = () => {
  const [form, setForm] = useState({ recordId: '', amountPaid: '' });
  const [activeRecords, setActiveRecords] = useState([]);
  const [payments, setPayments] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [calculatedAmount, setCalculatedAmount] = useState(0);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [recRes, payRes] = await Promise.all([recordAPI.getActive(), paymentAPI.getAll()]);
      setActiveRecords(recRes.data);
      setPayments(payRes.data);
    } catch { setActiveRecords([]); setPayments([]); }
  };

  const handleRecordSelect = (e) => {
    const recordId = e.target.value;
    setForm({ ...form, recordId });
    const record = activeRecords.find(r => r.recordId === recordId);
    setSelectedRecord(record);
    if (record) {
      const entry = new Date(record.entryTime);
      const now = new Date();
      const diffMs = now - entry;
      const diffHours = Math.ceil(diffMs / (1000 * 60 * 60));
      const hours = diffHours < 1 ? 1 : diffHours;
      setCalculatedAmount(hours * HOURLY_RATE);
      setForm({ recordId, amountPaid: hours * HOURLY_RATE });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.recordId) return;
    setMessage({ type: '', text: '' });
    setLoading(true);
    try {
      await paymentAPI.create({ recordId: form.recordId, amountPaid: form.amountPaid });
      setMessage({ type: 'success', text: 'Payment processed successfully! Bill generated.' });
      setForm({ recordId: '', amountPaid: '' });
      setSelectedRecord(null);
      setCalculatedAmount(0);
      loadData();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Payment failed' });
    } finally { setLoading(false); }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-darkGrey-400 mb-6">Payment Management</h1>

      <div className="bg-darkGrey-900 rounded-xl p-6 border border-darkGrey-700 mb-6">
        <h2 className="text-xl font-semibold text-white mb-4">Process Payment</h2>
        {message.text && (
          <div className={`px-4 py-3 rounded-lg mb-4 text-sm ${message.type === 'success' ? 'bg-green-900/50 border border-green-500 text-green-200' : 'bg-red-900/50 border border-red-500 text-red-200'}`}>
            {message.text}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-darkGrey-200 text-sm font-medium mb-2">Active Parking Record</label>
              <select value={form.recordId} onChange={handleRecordSelect}
                className="w-full px-4 py-3 bg-darkGrey-950 border border-darkGrey-700 rounded-lg text-white focus:border-darkGrey-500 outline-none transition" required>
                <option value="">Select Active Record</option>
                {activeRecords.map(r => (
                  <option key={r._id} value={r.recordId}>{r.recordId} - {r.plateNumber} (Slot: {r.slotNumber})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-darkGrey-200 text-sm font-medium mb-2">Amount Paid (RWF)</label>
              <input type="number" value={form.amountPaid} onChange={(e) => setForm({ ...form, amountPaid: e.target.value })}
                className="w-full px-4 py-3 bg-darkGrey-950 border border-darkGrey-700 rounded-lg text-white placeholder-darkGrey-400 focus:border-darkGrey-500 outline-none transition"
                placeholder="Calculated automatically" required />
            </div>
          </div>

          {selectedRecord && (
            <div className="bg-darkGrey-950 rounded-lg p-4 border border-darkGrey-700">
              <h3 className="text-white font-semibold mb-2">Parking Details</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div><span className="text-darkGrey-400">Plate:</span> <span className="text-white ml-1">{selectedRecord.plateNumber}</span></div>
                <div><span className="text-darkGrey-400">Driver:</span> <span className="text-white ml-1">{selectedRecord.driverName}</span></div>
                <div><span className="text-darkGrey-400">Slot:</span> <span className="text-white ml-1">{selectedRecord.slotNumber}</span></div>
                <div><span className="text-darkGrey-400">Entry:</span> <span className="text-white ml-1">{new Date(selectedRecord.entryTime).toLocaleString()}</span></div>
                <div><span className="text-darkGrey-400">Rate:</span> <span className="text-white ml-1">{HOURLY_RATE} RWF/hour</span></div>
                <div><span className="text-darkGrey-400">Calculated:</span> <span className="text-white ml-1 font-bold">{calculatedAmount} RWF</span></div>
              </div>
            </div>
          )}

          <button type="submit" disabled={loading || !form.recordId}
            className="px-6 py-3 bg-darkGrey-600 hover:bg-darkGrey-500 text-white font-semibold rounded-lg transition disabled:opacity-50">
            {loading ? 'Processing...' : 'Process Payment & Generate Bill'}
          </button>
        </form>
      </div>

      <div className="bg-darkGrey-900 rounded-xl p-6 border border-darkGrey-700">
        <h2 className="text-xl font-semibold text-white mb-4">Payment History</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-darkGrey-700">
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Payment ID</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Record ID</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Plate</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Amount</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr><td colSpan="5" className="py-8 text-center text-darkGrey-400">No payments yet</td></tr>
              ) : payments.map((payment) => (
                <tr key={payment._id} className="border-b border-darkGrey-800 hover:bg-darkGrey-800/50">
                  <td className="py-3 px-4 text-darkGrey-400 text-sm">{payment.paymentId}</td>
                  <td className="py-3 px-4 text-white text-sm">{payment.recordId}</td>
                  <td className="py-3 px-4 text-white text-sm">{payment.plateNumber}</td>
                  <td className="py-3 px-4 text-green-400 text-sm font-bold">{payment.amountPaid.toLocaleString()} RWF</td>
                  <td className="py-3 px-4 text-darkGrey-200 text-sm">{new Date(payment.paymentDate).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;
