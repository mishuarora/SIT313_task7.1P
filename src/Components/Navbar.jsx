import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav className="nav">
      <Link className="brand" to="/">DEV@Deakin</Link>
      <div className="nav__right">
        {!user ? (<>
          <Link className="btn ghost" to="/login">Login</Link>
          <Link className="btn" to="/signup">Sign Up</Link>
        </>) : (<button className="btn" onClick={logout}>Logout</button>)}
      </div>
    </nav>
  );
}
