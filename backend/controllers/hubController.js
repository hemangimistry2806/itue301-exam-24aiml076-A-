import Hub from '../models/Hub.js';
import hubCache from '../services/hubCache.js';

export async function listHubs(req, res, next) {
  try {
    const cachedHubs = hubCache.get('hubs:all');
    if (cachedHubs) {
      res.set('X-Cache', 'HIT');
      return res.status(200).json({ success: true, hubs: cachedHubs });
    }
    const hubs = await Hub.find().sort({ name: 1 }).lean();
    hubCache.set('hubs:all', hubs);
    res.set('X-Cache', 'MISS');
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
    hubCache.del('hubs:all');
    return res.status(200).json({ success: true, hub });
  } catch (error) {
    return next(error);
  }
}
