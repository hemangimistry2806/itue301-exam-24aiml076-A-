import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function BookParcelPage() {
  // useState controlled form inputs ki current values sambhalta hai.
  const [originHub, setOriginHub] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [serviceType, setServiceType] = useState('standard');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [trackingId, setTrackingId] = useState('');
  const { token } = useAuth();
  const weight = Number(weightKg);
  // Estimate render ke samay derive hota hai, isliye alag state ya sync ki zaroorat nahi.
  const estimatedCharge = Number.isFinite(weight) && weight > 0 ? Math.round((50 + 20 * weight) * (serviceType === 'express' ? 1.5 : 1)) : 0;
  async function submitBooking(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    setTrackingId('');
    try {
      const response = await fetch(`${API_URL}/api/v1/parcels`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ originHub, destinationCity, weightKg: weight, serviceType }),
      });
      if (!response.ok) throw new Error('Unable to book your parcel. Please try again.');
      const parcel = await response.json();
      setTrackingId(parcel.trackingId);
    } catch (requestError) {
      setError(requestError.message || 'Unable to book your parcel. Please try again.');
    } finally {
      setLoading(false);
    }
  }
  return <main className="page"><h1>Book a parcel</h1><p>Enter parcel details to see the estimated charge.</p>
    <form className="panel form" onSubmit={submitBooking}>
      <label>Origin hub<input required value={originHub} onChange={e => setOriginHub(e.target.value)} placeholder="e.g. Delhi Hub" /></label>
      <label>Destination city<input required value={destinationCity} onChange={e => setDestinationCity(e.target.value)} placeholder="e.g. Jaipur" /></label>
      <label>Weight (kg)<input required type="number" min="0.1" step="any" value={weightKg} onChange={e => setWeightKg(e.target.value)} placeholder="e.g. 2" /></label>
      <label>Service type<select value={serviceType} onChange={e => setServiceType(e.target.value)}><option value="standard">Standard</option><option value="express">Express</option></select></label>
      <p className="estimate">Estimated charge: ₹{estimatedCharge}</p>
      <button type="submit" disabled={loading}>{loading ? 'Booking…' : 'Book parcel'}</button>
      {error && <p role="alert">{error}</p>}
      {trackingId && <p role="status">Parcel booked. Tracking ID: <strong>{trackingId}</strong></p>}
    </form></main>;
}
