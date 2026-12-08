const statusColors = { booked: '#2563eb', 'in-transit': '#ea580c', 'out-for-delivery': '#9333ea', delivered: '#15803d', cancelled: '#6b7280' };

export default function ParcelCard({ trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel }) {
  return <article className="parcel-card">
    <div className="card-top"><h2>{trackingId}</h2><span className="badge" style={{ backgroundColor: statusColors[status] || '#6b7280' }}>{status}</span></div>
    {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
    <p><strong>Destination:</strong> {destinationCity}</p><p><strong>Weight:</strong> {weightKg} kg</p>
    <p><strong>Service:</strong> {serviceType}</p><p><strong>Charge:</strong> ₹{charge}</p>
    {status === 'booked' && <button className="danger-button" onClick={() => onCancel(trackingId)}>Cancel</button>}
  </article>;
}
