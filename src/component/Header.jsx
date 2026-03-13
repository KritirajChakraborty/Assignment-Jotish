import { useAuth } from "../context/authContext";
import { Link, useNavigate } from "react-router-dom";
import "./Header.css";

function Header() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="header-container">
        <h1 className="header-title">Employee Dashboard</h1>

        <nav className="header-nav">
          <Link to="/list" className="nav-link">
            List
          </Link>
          <Link to="/dashboard" className="nav-link">
            Dashboard
          </Link>
        </nav>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
