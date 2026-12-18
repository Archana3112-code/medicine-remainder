import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { PillIcon, HomeIcon, PlusIcon, LogoutIcon } from "./Icons.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

// Top bar for computers. On phones, a bottom tab bar is shown as well.
function Navbar() {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  // First letter of the name is shown inside the round avatar
  const firstLetter = user && user.name ? user.name.charAt(0).toUpperCase() : "?";

  function linkClass({ isActive }) {
    return isActive ? "nav-link active" : "nav-link";
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand">
            <span className="logo-mark">
              <PillIcon size={20} />
            </span>
            <span className="brand-text">Medicine Reminder</span>
          </Link>

          <nav className="nav-links">
            {token ? (
              <>
                <NavLink to="/dashboard" className={linkClass}>
                  Dashboard
                </NavLink>
                <NavLink to="/add-medicine" className={linkClass}>
                  Add Medicine
                </NavLink>
                {user && (
                  <span className="user-chip">
                    <span className="avatar">{firstLetter}</span>
                    <span className="user-name">{user.name}</span>
                  </span>
                )}
                <button className="btn btn-small btn-ghost" onClick={handleLogout}>
                  <LogoutIcon size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={linkClass}>
                  Login
                </NavLink>
                <Link to="/register" className="btn btn-small">
                  Register
                </Link>
              </>
            )}
          </nav>

          <ThemeToggle />
        </div>
      </header>

      {token && (
        <nav className="bottom-nav" aria-label="Main">
          <NavLink to="/dashboard" className={linkClass}>
            <HomeIcon size={22} />
            <span>Home</span>
          </NavLink>
          <NavLink to="/add-medicine" className="bottom-add" aria-label="Add medicine">
            <PlusIcon size={26} />
          </NavLink>
          <button className="nav-link" onClick={handleLogout}>
            <LogoutIcon size={22} />
            <span>Logout</span>
          </button>
        </nav>
      )}
    </>
  );
}

export default Navbar;
