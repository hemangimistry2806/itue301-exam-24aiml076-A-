import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ children, allowedRole }) {
  const { token, role } = useAuth();
  // Token nahi hai toh login par bhejte hain; role mismatch par customer page kholte hain.
  if (!token) return <Navigate to="/" replace />;
  if (allowedRole && role !== allowedRole) return <Navigate to="/my-parcels" replace />;
  return children;
}
