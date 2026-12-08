import { useState } from 'react';

export default function BookParcelPage() {
  // useState controlled form inputs ki current values sambhalta hai.
  const [originHub, setOriginHub] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [serviceType, setServiceType] = useState('standard');
  const weight = Number(weightKg);
  // Estimate render ke samay derive hota hai, isliye alag state ya sync ki zaroorat nahi.
  const estimatedCharge = Number.isFinite(weight) && weight > 0 ? Math.round((50 + 20 * weight) * (serviceType === 'express' ? 1.5 : 1)) : 0;
  return <main className="page"><h1>Book a parcel</h1><p>Enter parcel details to see the estimated charge.</p>
    <form className="panel form" onSubmit={e => e.preventDefault()}>
      <label>Origin hub<input required value={originHub} onChange={e => setOriginHub(e.target.value)} placeholder="e.g. Delhi Hub" /></label>
      <label>Destination city<input required value={destinationCity} onChange={e => setDestinationCity(e.target.value)} placeholder="e.g. Jaipur" /></label>
      <label>Weight (kg)<input required type="number" min="0.1" step="any" value={weightKg} onChange={e => setWeightKg(e.target.value)} placeholder="e.g. 2" /></label>
      <label>Service type<select value={serviceType} onChange={e => setServiceType(e.target.value)}><option value="standard">Standard</option><option value="express">Express</option></select></label>
      <p className="estimate">Estimated charge: ₹{estimatedCharge}</p>
    </form></main>;
}
