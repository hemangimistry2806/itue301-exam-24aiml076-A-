import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import ParcelCard from '../components/ParcelCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const loadError = 'Unable to load your parcels. Please try again.';
const statuses = ['All', 'booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'];

export default function MyParcelsPage() {
  const { token, logout } = useAuth();
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [redirect, setRedirect] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function loadParcels() {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(`${API_URL}/api/v1/parcels/my`, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        });
        if (response.status === 401) {
          logout();
          setRedirect(true);
          return;
        }
        if (!response.ok) throw new Error(loadError);
        const data = await response.json();
        setParcels(Array.isArray(data) ? data : data.parcels ?? []);
      } catch (requestError) {
        if (requestError.name !== 'AbortError') setError(loadError);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadParcels();
    return () => controller.abort();
  }, [token, logout]);

  async function cancelParcel(id) {
    setError('');
    const selectedParcel = parcels.find(parcel => parcel.trackingId === id);
    const parcelId = selectedParcel?._id || selectedParcel?.id || id;
    try {
      const response = await fetch(`${API_URL}/api/v1/parcels/${parcelId}/cancel`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.status === 401) {
        logout();
        setRedirect(true);
        return;
      }
      if (!response.ok) throw new Error();
      const result = await response.json();
      const updatedParcel = result.parcel ?? result.data?.parcel ?? result.data ?? result;
      setParcels(current => current.map(parcel =>
        (parcel.trackingId === id || parcel._id === parcelId || parcel.id === parcelId)
          ? { ...parcel, ...updatedParcel }
          : parcel,
      ));
    } catch {
      setError(loadError);
    }
  }

  if (redirect) return <Navigate to="/" replace />;
  // Filter fetched data locally so changing the dropdown never triggers another request.
  const visibleParcels = parcels.filter(parcel => statusFilter === 'All' || parcel.status === statusFilter);

  return <main className="page"><h1>My parcels</h1>
    <label className="filter-label">Filter by status
      <select value={statusFilter} onChange={event => setStatusFilter(event.target.value)}>
        {statuses.map(status => <option key={status} value={status}>{status}</option>)}
      </select>
    </label>
    {loading && <p role="status">Loading parcels…</p>}
    {error && <p role="alert">{error}</p>}
    {!loading && !error && visibleParcels.length === 0 && <p>No parcels found.</p>}
    <section className="parcel-grid">{visibleParcels.map(parcel => <ParcelCard
      key={parcel._id || parcel.id || parcel.trackingId}
      {...parcel}
      trackingId={parcel.trackingId}
      onCancel={cancelParcel}
    />)}</section>
  </main>;
}
