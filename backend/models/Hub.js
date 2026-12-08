import mongoose from 'mongoose';

const hubSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  city: { type: String, required: true, trim: true },
  isOperational: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model('Hub', hubSchema);
