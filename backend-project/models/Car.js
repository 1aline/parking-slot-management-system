const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  carId: {
    type: String,
    unique: true
  },
  plateNumber: {
    type: String,
    required: true,
    unique: true,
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
  createdAt: {
    type: Date,
    default: Date.now
  }
});

carSchema.pre('save', async function (next) {
  if (!this.carId) {
    const count = await mongoose.model('Car').countDocuments();
    this.carId = `CAR${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Car', carSchema);
