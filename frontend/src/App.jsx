import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import LoginPage from './pages/LoginPage.jsx';
import BookParcelPage from './pages/BookParcelPage.jsx';
import MyParcelsPage from './pages/MyParcelsPage.jsx';

// React.lazy agent code ko alag chunk mein rakhta hai aur route par load karta hai.
const AgentPanel = lazy(() => import('./pages/AgentPanel.jsx'));

export default function App() {
  return <AuthProvider><BrowserRouter><NavBar /><Suspense fallback={<main className="page"><p className="panel">Loading agent tools…</p></main>}>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/book" element={<ProtectedRoute><BookParcelPage /></ProtectedRoute>} />
      <Route path="/my-parcels" element={<ProtectedRoute><MyParcelsPage /></ProtectedRoute>} />
      <Route path="/agent" element={<ProtectedRoute allowedRole="agent"><AgentPanel /></ProtectedRoute>} />
    </Routes>
  </Suspense></BrowserRouter></AuthProvider>;
}
