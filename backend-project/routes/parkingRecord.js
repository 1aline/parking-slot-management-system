const express = require('express');
const router = express.Router();
const ParkingRecord = require('../models/ParkingRecord');
const ParkingSlot = require('../models/ParkingSlot');
const Payment = require('../models/Payment');
const { requireAuth } = require('../middleware/auth');

router.post('/', requireAuth, async (req, res) => {
  try {
    const { plateNumber, driverName, phoneNumber, slotNumber } = req.body;
    const slot = await ParkingSlot.findOne({ slotNumber });
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    if (slot.status === 'Occupied') return res.status(400).json({ message: 'Slot is already occupied' });
    const existingActive = await ParkingRecord.findOne({ plateNumber, status: 'Active' });
    if (existingActive) return res.status(400).json({ message: 'Car already has an active parking record' });
    const record = new ParkingRecord({ user: req.session.userId, plateNumber, driverName, phoneNumber, slotNumber });
    await record.save();
    slot.status = 'Occupied';
    await slot.save();
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', requireAuth, async (req, res) => {
  try {
    const records = await ParkingRecord.find({ user: req.session.userId }).sort({ createdAt: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/active', requireAuth, async (req, res) => {
  try {
    const records = await ParkingRecord.find({ user: req.session.userId, status: 'Active' }).sort({ entryTime: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', requireAuth, async (req, res) => {
  try {
    const record = await ParkingRecord.findOne({ _id: req.params.id, user: req.session.userId });
    if (!record) return res.status(404).json({ message: 'Record not found' });
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { plateNumber, driverName, phoneNumber, slotNumber } = req.body;
    const record = await ParkingRecord.findOne({ _id: req.params.id, user: req.session.userId });
    if (!record) return res.status(404).json({ message: 'Record not found' });
    if (record.status === 'Completed') return res.status(400).json({ message: 'Cannot update completed record' });
    if (plateNumber) record.plateNumber = plateNumber;
    if (driverName) record.driverName = driverName;
    if (phoneNumber) record.phoneNumber = phoneNumber;
    if (slotNumber) {
      const oldSlot = await ParkingSlot.findOne({ slotNumber: record.slotNumber });
      if (oldSlot) { oldSlot.status = 'Available'; await oldSlot.save(); }
      const newSlot = await ParkingSlot.findOne({ slotNumber });
      if (!newSlot) return res.status(404).json({ message: 'New slot not found' });
      if (newSlot.status === 'Occupied') return res.status(400).json({ message: 'New slot is already occupied' });
      record.slotNumber = slotNumber;
      newSlot.status = 'Occupied'; await newSlot.save();
    }
    await record.save();
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const record = await ParkingRecord.findOne({ _id: req.params.id, user: req.session.userId });
    if (!record) return res.status(404).json({ message: 'Record not found' });
    if (record.status === 'Completed') {
      await Payment.deleteMany({ recordId: record.recordId });
    }
    const slot = await ParkingSlot.findOne({ slotNumber: record.slotNumber });
    if (slot) { slot.status = 'Available'; await slot.save(); }
    await ParkingRecord.findByIdAndDelete(req.params.id);
    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
