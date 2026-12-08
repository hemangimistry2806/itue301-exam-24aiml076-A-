import Hub from '../models/Hub.js';

export async function listHubs(req, res, next) {
  try {
    const hubs = await Hub.find().sort({ name: 1 });
    return res.status(200).json({ success: true, hubs });
  } catch (error) {
    return next(error);
  }
}

export async function toggleHub(req, res, next) {
  try {
    const hub = await Hub.findById(req.params.id);
    if (!hub) return res.status(404).json({ success: false, message: 'Hub not found.' });
    hub.isOperational = !hub.isOperational;
    await hub.save();
    return res.status(200).json({ success: true, hub });
  } catch (error) {
    return next(error);
  }
}
