const express = require('express');
const router = express.Router();
const ParkingRecord = require('../models/ParkingRecord');
const Payment = require('../models/Payment');
const { requireAuth } = require('../middleware/auth');

router.get('/:recordId', requireAuth, async (req, res) => {
  try {
    const record = await ParkingRecord.findOne({ recordId: req.params.recordId, user: req.session.userId });
    if (!record) return res.status(404).json({ message: 'Record not found' });
    const payment = await Payment.findOne({ recordId: req.params.recordId, user: req.session.userId });
    if (!payment) return res.status(404).json({ message: 'Payment not found for this record' });
    const bill = {
      billNumber: `BILL${record.recordId.replace('REC', '')}`,
      plateNumber: record.plateNumber,
      driverName: record.driverName,
      phoneNumber: record.phoneNumber,
      slotNumber: record.slotNumber,
      entryTime: record.entryTime,
      exitTime: record.exitTime,
      duration: record.duration,
      ratePerHour: 500,
      amountPaid: payment.amountPaid,
      paymentDate: payment.paymentDate,
      status: record.status
    };
    res.json(bill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', requireAuth, async (req, res) => {
  try {
    const records = await ParkingRecord.find({ user: req.session.userId, status: 'Completed' }).sort({ paymentDate: -1 });
    const bills = [];
    for (const record of records) {
      const payment = await Payment.findOne({ recordId: record.recordId, user: req.session.userId });
      if (payment) {
        bills.push({
          billNumber: `BILL${record.recordId.replace('REC', '')}`,
          plateNumber: record.plateNumber,
          driverName: record.driverName,
          phoneNumber: record.phoneNumber,
          slotNumber: record.slotNumber,
          entryTime: record.entryTime,
          exitTime: record.exitTime,
          duration: record.duration,
          ratePerHour: 500,
          amountPaid: payment.amountPaid,
          paymentDate: payment.paymentDate,
          recordId: record.recordId
        });
      }
    }
    res.json(bills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
