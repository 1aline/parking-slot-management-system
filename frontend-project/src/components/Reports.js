import React, { useState, useEffect } from 'react';
import { billAPI, recordAPI, carAPI, slotAPI, paymentAPI } from '../services/api';

const Reports = () => {
  const [bills, setBills] = useState([]);
  const [activeRecords, setActiveRecords] = useState([]);
  const [stats, setStats] = useState({ totalCars: 0, totalSlots: 0, availableSlots: 0, totalRevenue: 0, activeParking: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadReportData(); }, []);

  const loadReportData = async () => {
    setLoading(true);
    try {
      const [billsRes, activeRes, carsRes, slotsRes, paymentsRes] = await Promise.all([
        billAPI.getAll(), recordAPI.getActive(), carAPI.getAll(), slotAPI.getAll(), paymentAPI.getAll()
      ]);
      setBills(billsRes.data);
      setActiveRecords(activeRes.data);
      const totalRevenue = paymentsRes.data.reduce((sum, p) => sum + p.amountPaid, 0);
      const availableSlots = slotsRes.data.filter(s => s.status === 'Available').length;
      setStats({
        totalCars: carsRes.data.length,
        totalSlots: slotsRes.data.length,
        availableSlots,
        totalRevenue,
        activeParking: activeRes.data.length
      });
    } catch { } finally { setLoading(false); }
  };

  const printBill = (bill) => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html><head><title>SmartPark Bill - ${bill.billNumber}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
        .bill { max-width: 600px; margin: auto; border: 2px solid #ea580c; padding: 30px; border-radius: 10px; }
        h1 { color: #ea580c; text-align: center; margin-bottom: 5px; }
        .subtitle { text-align: center; color: #666; margin-bottom: 30px; }
        .details { width: 100%; border-collapse: collapse; }
        .details td { padding: 10px; border-bottom: 1px solid #eee; }
        .details td:first-child { font-weight: bold; color: #ea580c; width: 40%; }
        .total { font-size: 24px; text-align: right; color: #ea580c; font-weight: bold; margin-top: 20px; }
        .footer { text-align: center; color: #999; margin-top: 30px; font-size: 12px; }
        .status { display: inline-block; padding: 5px 15px; border-radius: 20px; background: #10b981; color: white; }
      </style></head><body>
      <div class="bill">
        <h1>SmartPark</h1>
        <div class="subtitle">Parking Management System - Invoice</div>
        <h2 style="color: #ea580c; text-align: center;">Bill #${bill.billNumber}</h2>
        <table class="details">
          <tr><td>Plate Number:</td><td>${bill.plateNumber}</td></tr>
          <tr><td>Driver Name:</td><td>${bill.driverName}</td></tr>
          <tr><td>Phone:</td><td>${bill.phoneNumber}</td></tr>
          <tr><td>Slot Number:</td><td>${bill.slotNumber}</td></tr>
          <tr><td>Entry Time:</td><td>${new Date(bill.entryTime).toLocaleString()}</td></tr>
          <tr><td>Exit Time:</td><td>${new Date(bill.exitTime).toLocaleString()}</td></tr>
          <tr><td>Duration:</td><td>${bill.duration} hour(s)</td></tr>
          <tr><td>Rate:</td><td>${bill.ratePerHour.toLocaleString()} RWF/hour</td></tr>
          <tr><td>Amount Paid:</td><td style="font-weight: bold; color: #ea580c;">${bill.amountPaid.toLocaleString()} RWF</td></tr>
          <tr><td>Payment Date:</td><td>${new Date(bill.paymentDate).toLocaleString()}</td></tr>
          <tr><td>Status:</td><td><span class="status">Paid</span></td></tr>
        </table>
        <div class="total">Total: ${bill.amountPaid.toLocaleString()} RWF</div>
        <div class="footer">Thank you for using SmartPark!<br>Rubavu District, Western Province, Rwanda</div>
      </div>
      <script>window.onload = function() { window.print(); }</script>
      </body></html>
    `);
    printWindow.document.close();
  };

  if (loading) return <div className="p-6 text-center text-darkGrey-400">Loading reports...</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-darkGrey-400 mb-6">Reports & Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-darkGrey-900 rounded-xl p-5 border border-darkGrey-700">
          <p className="text-darkGrey-400 text-sm">Total Cars</p>
          <p className="text-3xl font-bold text-white mt-1">{stats.totalCars}</p>
        </div>
        <div className="bg-darkGrey-900 rounded-xl p-5 border border-darkGrey-700">
          <p className="text-darkGrey-400 text-sm">Total Slots</p>
          <p className="text-3xl font-bold text-white mt-1">{stats.totalSlots}</p>
        </div>
        <div className="bg-darkGrey-900 rounded-xl p-5 border border-darkGrey-700">
          <p className="text-darkGrey-400 text-sm">Available Slots</p>
          <p className="text-3xl font-bold text-green-400 mt-1">{stats.availableSlots}</p>
        </div>
        <div className="bg-darkGrey-900 rounded-xl p-5 border border-darkGrey-700">
          <p className="text-darkGrey-400 text-sm">Active Parking</p>
          <p className="text-3xl font-bold text-yellow-400 mt-1">{stats.activeParking}</p>
        </div>
        <div className="bg-darkGrey-900 rounded-xl p-5 border border-darkGrey-700">
          <p className="text-darkGrey-400 text-sm">Total Revenue</p>
          <p className="text-3xl font-bold text-green-400 mt-1">{stats.totalRevenue.toLocaleString()} RWF</p>
        </div>
      </div>

      <div className="bg-darkGrey-900 rounded-xl p-6 border border-darkGrey-700">
        <h2 className="text-xl font-semibold text-white mb-4">Billing History</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-darkGrey-700">
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Bill #</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Plate</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Driver</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Slot</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Duration</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Amount</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Date</th>
                <th className="py-3 px-4 text-darkGrey-300 text-sm">Action</th>
              </tr>
            </thead>
            <tbody>
              {bills.length === 0 ? (
                <tr><td colSpan="8" className="py-8 text-center text-darkGrey-400">No bills generated yet</td></tr>
              ) : bills.map((bill, i) => (
                <tr key={i} className="border-b border-darkGrey-800 hover:bg-darkGrey-800/50">
                  <td className="py-3 px-4 text-darkGrey-400 text-sm">{bill.billNumber}</td>
                  <td className="py-3 px-4 text-white text-sm font-medium">{bill.plateNumber}</td>
                  <td className="py-3 px-4 text-darkGrey-200 text-sm">{bill.driverName}</td>
                  <td className="py-3 px-4 text-white text-sm">{bill.slotNumber}</td>
                  <td className="py-3 px-4 text-white text-sm">{bill.duration} hr(s)</td>
                  <td className="py-3 px-4 text-green-400 text-sm font-bold">{bill.amountPaid.toLocaleString()} RWF</td>
                  <td className="py-3 px-4 text-darkGrey-200 text-sm">{new Date(bill.paymentDate).toLocaleDateString()}</td>
                  <td className="py-3 px-4">
                    <button onClick={() => printBill(bill)}
                      className="px-3 py-1 bg-darkGrey-600 hover:bg-darkGrey-500 text-white text-xs rounded transition">
                      Print Bill
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
