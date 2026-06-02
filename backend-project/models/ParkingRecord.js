const mongoose = require('mongoose');

const parkingRecordSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  recordId: {
    type: String,
    unique: true
  },
  plateNumber: {
    type: String,
    required: true,
    trim: true,
    uppercase: true
  },
  driverName: {
    type: String,
    required: true,
    trim: true
  },
  phoneNumber: {
    type: String,
    required: true,
    trim: true
  },
  slotNumber: {
    type: String,
    required: true,
    trim: true
  },
  entryTime: {
    type: Date,
    required: true,
    default: Date.now
  },
  exitTime: {
    type: Date
  },
  duration: {
    type: Number,
    default: 0
  },
  amountPaid: {
    type: Number,
    default: 0
  },
  paymentDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['Active', 'Completed'],
    default: 'Active'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

parkingRecordSchema.pre('save', async function (next) {
  if (!this.recordId) {
    const count = await mongoose.model('ParkingRecord').countDocuments();
    this.recordId = `REC${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('ParkingRecord', parkingRecordSchema);
