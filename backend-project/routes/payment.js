const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');
const ParkingRecord = require('../models/ParkingRecord');
const ParkingSlot = require('../models/ParkingSlot');
const { requireAuth } = require('../middleware/auth');

router.post('/', requireAuth, async (req, res) => {
  try {
    const { recordId, amountPaid, paymentDate } = req.body;
    const record = await ParkingRecord.findOne({ recordId });
    if (!record) return res.status(404).json({ message: 'Parking record not found' });
    if (record.status === 'Completed') return res.status(400).json({ message: 'Already paid' });
    const payment = new Payment({ user: req.session.userId, recordId, plateNumber: record.plateNumber, amountPaid, paymentDate: paymentDate || new Date() });
    await payment.save();
    record.exitTime = new Date();
    const entry = new Date(record.entryTime);
    const exit = new Date(record.exitTime);
    const diffMs = exit - entry;
    const diffHours = Math.ceil(diffMs / (1000 * 60 * 60));
    record.duration = diffHours < 1 ? 1 : diffHours;
    record.amountPaid = amountPaid;
    record.paymentDate = payment.paymentDate;
    record.status = 'Completed';
    await record.save();
    const slot = await ParkingSlot.findOne({ slotNumber: record.slotNumber });
    if (slot) { slot.status = 'Available'; await slot.save(); }
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', requireAuth, async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.session.userId }).sort({ paymentDate: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
