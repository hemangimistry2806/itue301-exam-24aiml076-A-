const allowedServices = ['standard', 'express'];

export default function validateParcel(req, res, next) {
  const { destinationCity, weightKg, serviceType } = req.body || {};
  if (typeof destinationCity !== 'string' || !destinationCity.trim()) {
    return res.status(400).json({ success: false, message: 'destinationCity is required.' });
  }
  if (typeof weightKg !== 'number' || !Number.isFinite(weightKg) || weightKg <= 0) {
    return res.status(400).json({ success: false, message: 'weightKg must be a positive number.' });
  }
  if (!allowedServices.includes(serviceType)) {
    return res.status(400).json({ success: false, message: 'serviceType must be standard or express.' });
  }
  return next();
}
