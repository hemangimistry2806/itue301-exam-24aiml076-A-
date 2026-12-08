import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  name: { type: String, trim: true, default: '' },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['customer', 'agent'], default: 'customer', required: true },
}, { timestamps: true });

export default mongoose.model('Customer', customerSchema, 'users');
