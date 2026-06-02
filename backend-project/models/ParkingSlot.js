const mongoose = require('mongoose');

const parkingSlotSchema = new mongoose.Schema({
  slotId: {
    type: String,
    unique: true
  },
  slotNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    uppercase: true
  },
  status: {
    type: String,
    enum: ['Available', 'Occupied'],
    default: 'Available'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

parkingSlotSchema.pre('save', async function (next) {
  if (!this.slotId) {
    const count = await mongoose.model('ParkingSlot').countDocuments();
    this.slotId = `SLOT${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('ParkingSlot', parkingSlotSchema);
