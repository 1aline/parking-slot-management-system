const express = require('express');
const router = express.Router();
const ParkingSlot = require('../models/ParkingSlot');
const { requireAuth } = require('../middleware/auth');

router.post('/', requireAuth, async (req, res) => {
  try {
    const { slotNumber, status } = req.body;
    const slot = new ParkingSlot({ slotNumber, status: status || 'Available' });
    await slot.save();
    res.status(201).json(slot);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/available', requireAuth, async (req, res) => {
  try {
    const slots = await ParkingSlot.find({ status: 'Available' }).sort({ slotNumber: 1 });
    res.json(slots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', requireAuth, async (req, res) => {
  try {
    const slots = await ParkingSlot.find().sort({ createdAt: -1 });
    res.json(slots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { status } = req.body;
    const slot = await ParkingSlot.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    res.json(slot);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
