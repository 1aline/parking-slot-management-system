const express = require('express');
const router = express.Router();
const Car = require('../models/Car');
const { requireAuth } = require('../middleware/auth');

router.post('/', requireAuth, async (req, res) => {
  try {
    const { plateNumber, driverName, phoneNumber } = req.body;
    const car = new Car({ user: req.session.userId, plateNumber, driverName, phoneNumber });
    await car.save();
    res.status(201).json(car);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', requireAuth, async (req, res) => {
  try {
    const cars = await Car.find({ user: req.session.userId }).sort({ createdAt: -1 });
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', requireAuth, async (req, res) => {
  try {
    const car = await Car.findOne({ _id: req.params.id, user: req.session.userId });
    if (!car) return res.status(404).json({ message: 'Car not found' });
    res.json(car);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
