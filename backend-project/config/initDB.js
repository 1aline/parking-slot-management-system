const mongoose = require('mongoose');
const dotenv = require('dotenv');
const ParkingSlot = require('../models/ParkingSlot');

dotenv.config();

const initDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const slotCount = await ParkingSlot.countDocuments();
    if (slotCount === 0) {
      const slots = [];
      for (let i = 1; i <= 20; i++) {
        const letter = String.fromCharCode(64 + Math.ceil(i / 10));
        const number = i % 10 === 0 ? 10 : i % 10;
        slots.push({ slotNumber: `${letter}${String(number).padStart(2, '0')}`, status: 'Available' });
      }
      await ParkingSlot.insertMany(slots);
      console.log('Default 20 parking slots created');
    }

    console.log('Database initialization complete');
    process.exit(0);
  } catch (error) {
    console.error('Init error:', error);
    process.exit(1);
  }
};

initDB();
