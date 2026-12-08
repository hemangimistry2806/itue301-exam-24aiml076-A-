import NodeCache from 'node-cache';

const hubCache = new NodeCache({ stdTTL: 60, checkperiod: 120 });

export default hubCache;
