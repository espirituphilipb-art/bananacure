import { NavLink, useNavigate } from "react-router-dom";
import {
  FaChartLine,
  FaBroadcastTower,
  FaUsers,
  FaSignOutAlt,
} from "react-icons/fa";
import "./BottomNav.css";

function BottomNav() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userName = storedUser.username || "Field Supervisor";

  return (
    <div className="bottom-nav-shell">
      <nav className="bottom-nav-dock" aria-label="Bottom Navigation">
        <div className="bottom-nav-links">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "bottom-nav-btn active" : "bottom-nav-btn"
            }
          >
            <FaChartLine className="bottom-nav-icon" />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/devices"
            className={({ isActive }) =>
              isActive ? "bottom-nav-btn active" : "bottom-nav-btn"
            }
          >
            <FaBroadcastTower className="bottom-nav-icon" />
            <span>Devices</span>
          </NavLink>

          <NavLink
            to="/users"
            className={({ isActive }) =>
              isActive ? "bottom-nav-btn active" : "bottom-nav-btn"
            }
          >
            <FaUsers className="bottom-nav-icon" />
            <span>Users</span>
          </NavLink>
        </div>

        <div className="bottom-nav-divider" />

        <div className="bottom-nav-user">
          <div className="bottom-nav-avatar">BC</div>
          <div className="bottom-nav-user-meta">
            <h4>{userName}</h4>
            <p>Drone Monitoring Center</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="bottom-nav-logout"
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </nav>
    </div>
  );
}

export default BottomNav;