import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function NavBar() {
  const { token, role, logout } = useAuth();
  return <header className="navbar"><Link className="brand" to="/">SwiftParcel</Link>
    {token && <nav><Link to="/book">Book parcel</Link><Link to="/my-parcels">My parcels</Link>{role === 'agent' && <Link to="/agent">Agent panel</Link>}<button className="link-button" onClick={logout}>Logout</button></nav>}
  </header>;
}
