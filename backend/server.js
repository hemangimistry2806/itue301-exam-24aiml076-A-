import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import app from './app.js';
import Hub from './models/Hub.js';
import parcelEvents from './events/parcelEvents.js';
import notificationListener from './listeners/notificationListener.js';

dotenv.config({ path: fileURLToPath(new URL('./.env', import.meta.url)) });

const port = Number(process.env.PORT) || 5000;

parcelEvents.on('parcel-booked', notificationListener);

async function seedHubs() {
  const hubs = [
    { name: 'Delhi Hub', city: 'Delhi', isOperational: true },
    { name: 'Mumbai Hub', city: 'Mumbai', isOperational: true },
    { name: 'Bengaluru Hub', city: 'Bengaluru', isOperational: false },
  ];
  await Hub.bulkWrite(hubs.map(hub => ({
    updateOne: { filter: { name: hub.name }, update: { $setOnInsert: hub }, upsert: true },
  })));
}

if (!process.env.JWT_SECRET || !process.env.MONGO_URI) {
  console.error('Startup requires JWT_SECRET and MONGO_URI in backend/.env.');
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGO_URI);
  await seedHubs();
  app.listen(port, () => console.log(`SwiftParcel API listening on port ${port}`));
} catch (error) {
  console.error(`Could not initialize MongoDB: ${error.message}`);
  process.exit(1);
}
