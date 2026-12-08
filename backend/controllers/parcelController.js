import { randomBytes } from 'node:crypto';
import Parcel from '../models/Parcel.js';

function parcelCharge(weightKg, serviceType) {
  return Math.round((50 + 20 * weightKg) * (serviceType === 'express' ? 1.5 : 1));
}

export async function createParcel(req, res, next) {
  try {
    const { originHub, destinationCity, weightKg, serviceType } = req.body;
    const parcel = await Parcel.create({
      trackingId: `SP-${randomBytes(5).toString('hex').toUpperCase()}`,
      customer: req.user.id,
      originHub,
      destinationCity: destinationCity.trim(),
      weightKg,
      serviceType,
      charge: parcelCharge(weightKg, serviceType),
    });
    return res.status(201).json({ success: true, parcel });
  } catch (error) {
    return next(error);
  }
}

export async function listMyParcels(req, res, next) {
  try {
    const parcels = await Parcel.find({ customer: req.user.id }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, parcels });
  } catch (error) {
    return next(error);
  }
}

export async function cancelParcel(req, res, next) {
  try {
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found.' });
    if (parcel.customer.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You do not own this parcel.' });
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
    const allowedStatuses = ['booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'];
    if (!allowedStatuses.includes(req.body?.status)) {
      return res.status(400).json({ success: false, message: 'A valid parcel status is required.' });
    }
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found.' });
    parcel.status = req.body.status;
    await parcel.save();
    return res.status(200).json({ success: true, parcel });
  } catch (error) {
    return next(error);
  }
}
