import { useState } from 'react';
import ParcelCard from '../components/ParcelCard.jsx';

const sampleParcels = [
  { trackingId: 'SP-2401', destinationCity: 'Jaipur', weightKg: 2, serviceType: 'standard', status: 'booked', charge: 90 },
  { trackingId: 'SP-2402', destinationCity: 'Pune', weightKg: 1.5, serviceType: 'express', status: 'in-transit', charge: 120 },
  { trackingId: 'SP-2403', destinationCity: 'Kochi', weightKg: 3, serviceType: 'standard', status: 'delivered', charge: 110 },
];

export default function MyParcelsPage() {
  const [parcels, setParcels] = useState(sampleParcels);
  // Parent local state update karta hai; ParcelCard sirf callback invoke karta hai.
  function cancelParcel(trackingId) {
    setParcels(current => current.map(parcel => parcel.trackingId === trackingId ? { ...parcel, status: 'cancelled' } : parcel));
  }
  return <main className="page"><h1>My parcels</h1><p>Sample frontend parcels for the component demonstration.</p>
    <section className="parcel-grid">{parcels.map(parcel => <ParcelCard key={parcel.trackingId} {...parcel} onCancel={cancelParcel} />)}</section></main>;
}
