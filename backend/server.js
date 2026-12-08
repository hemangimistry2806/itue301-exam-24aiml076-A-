import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const port = Number(process.env.PORT) || 5000;

if (!process.env.JWT_SECRET || !process.env.MONGO_URI) {
  console.error('Startup requires JWT_SECRET and MONGO_URI in backend/.env.');
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGO_URI);
  app.listen(port, () => console.log(`SwiftParcel API listening on port ${port}`));
} catch (error) {
  console.error(`Could not connect to MongoDB: ${error.message}`);
  process.exit(1);
}
