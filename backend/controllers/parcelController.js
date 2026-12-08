import { randomBytes } from 'node:crypto';
import mongoose from 'mongoose';
import Customer from '../models/Customer.js';
import Hub from '../models/Hub.js';
import Parcel from '../models/Parcel.js';
import parcelEvents from '../events/parcelEvents.js';

function parcelCharge(weightKg, serviceType) {
  return Math.round((50 + 20 * weightKg) * (serviceType === 'express' ? 1.5 : 1));
}

export async function createParcel(req, res, next) {
  try {
    const { originHub, originHubId, destinationCity, weightKg, serviceType } = req.body;
    const requestedHub = originHubId || originHub;
    const hub = requestedHub && mongoose.isValidObjectId(requestedHub)
      ? await Hub.findById(requestedHub)
      : await Hub.findOne({ $or: [{ name: requestedHub }, { city: requestedHub }] });
    if (!hub) return res.status(400).json({ success: false, message: 'A valid origin hub is required.' });
    if (!hub.isOperational) return res.status(409).json({ success: false, message: 'The selected origin hub is not operational.' });
    const customer = await Customer.findById(req.user.id).select('email');
    if (!customer) return res.status(401).json({ success: false, message: 'Customer account not found.' });
    const parcel = await Parcel.create({
      trackingId: `SP-${randomBytes(5).toString('hex').toUpperCase()}`,
      customerId: req.user.id,
      originHubId: hub._id,
      destinationCity: destinationCity.trim(),
      weightKg,
      serviceType,
      charge: parcelCharge(weightKg, serviceType),
    });
    parcelEvents.emit('parcel-booked', {
      trackingId: parcel.trackingId,
      destinationCity: parcel.destinationCity,
      customerEmail: customer.email,
    });
    return res.status(201).json({ success: true, parcel });
  } catch (error) {
    return next(error);
  }
}

export async function listMyParcels(req, res, next) {
  try {
    const parcels = await Parcel.find({ customerId: req.user.id })
      .populate('originHubId', 'name city')
      .sort({ createdAt: -1 });
    return res.status(200).json({ success: true, parcels });
  } catch (error) {
    return next(error);
  }
}

export async function cancelParcel(req, res, next) {
  try {
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found.' });
    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You do not own this parcel.' });
    }
    if (parcel.status !== 'booked') {
      return res.status(409).json({ success: false, message: 'Only booked parcels can be cancelled.' });
    }
    parcel.status = 'cancelled';
    await parcel.save();
    return res.status(200).json({ success: true, parcel });
  } catch (error) {
    return next(error);
  }
}

export async function updateParcelStatus(req, res, next) {
  try {
    const nextStatus = { booked: 'in-transit', 'in-transit': 'out-for-delivery', 'out-for-delivery': 'delivered' };
    if (!Object.values(nextStatus).includes(req.body?.status)) return res.status(400).json({ success: false, message: 'A valid next parcel status is required.' });
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found.' });
    if (nextStatus[parcel.status] !== req.body.status) {
      return res.status(409).json({ success: false, message: 'Only the next parcel status transition is allowed.' });
    }
    parcel.status = req.body.status;
    await parcel.save();
    return res.status(200).json({ success: true, parcel });
  } catch (error) {
    return next(error);
  }
}
