import mongoose from 'mongoose';

const parcelSchema = new mongoose.Schema({
  trackingId: { type: String, required: true, unique: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  originHub: { type: String, trim: true, default: '' },
  destinationCity: { type: String, required: true, trim: true },
  weightKg: { type: Number, required: true, min: 0 },
  serviceType: { type: String, enum: ['standard', 'express'], required: true },
  status: { type: String, enum: ['booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'], default: 'booked' },
  charge: { type: Number, required: true, min: 0 },
}, { timestamps: true });

export default mongoose.model('Parcel', parcelSchema);
