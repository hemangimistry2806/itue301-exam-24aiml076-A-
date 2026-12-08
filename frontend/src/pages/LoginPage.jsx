import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const [name, setName] = useState('Aarav');
  const [role, setRole] = useState('customer');
  const { token, role: currentRole, login } = useAuth();
  const navigate = useNavigate();
  if (token) return <Navigate to={currentRole === 'agent' ? '/agent' : '/book'} replace />;
  function handleSubmit(event) { event.preventDefault(); login(name.trim() || 'Customer', role); navigate(role === 'agent' ? '/agent' : '/book'); }
  return <main className="page narrow"><h1>Welcome to SwiftParcel</h1><p>Frontend-only demo sign-in for Task 1 route testing.</p>
    <form className="panel form" onSubmit={handleSubmit}><label>Name<input value={name} onChange={e => setName(e.target.value)} /></label>
      <label>Demo role<select value={role} onChange={e => setRole(e.target.value)}><option value="customer">Customer</option><option value="agent">Agent</option></select></label>
      <button type="submit">Continue</button><small>This demo does not use a backend or real authentication.</small>
    </form></main>;
}
