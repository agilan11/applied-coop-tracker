import { useState } from "react";
import PropTypes from "prop-types";
import { Link, NavLink } from "react-router-dom";
import { userShape } from "../../utils/propShapes.js";
import "./NavBar.css";

export default function NavBar({ user, onLogout }) {
  const linkClass = ({ isActive }) =>
    isActive ? "navbar-link navbar-link-active" : "navbar-link";

  const [isDark, setIsDark] = useState(
    document.documentElement.dataset.theme === "dark",
  );

  const toggleTheme = () => {
    const next = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
    setIsDark(!isDark);
  };

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Main">
        <Link to="/" className="navbar-brand">
          <img src="/applied-icon.svg" alt="" width="28" height="28" />
          Applied
        </Link>
        <ul className="navbar-links">
          <li>
            <NavLink to="/applications" className={linkClass}>
              My Applications
            </NavLink>
          </li>
          {user && (
            <li>
              <NavLink to="/stats" className={linkClass}>
                Insights
              </NavLink>
            </li>
          )}
          <li>
            <NavLink to="/questions" className={linkClass}>
              Question Bank
            </NavLink>
          </li>
        </ul>
        <div className="navbar-user">
          <button
            type="button"
            className="btn btn-secondary navbar-theme-toggle"
            aria-pressed={isDark}
            onClick={toggleTheme}
          >
            {isDark && <span aria-hidden="true">✓</span>}
            Dark theme
          </button>
          {user ? (
            <>
              <span className="navbar-greeting">Hi, {user.displayName}</span>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onLogout}
              >
                Log out
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Log in
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

NavBar.propTypes = {
  user: userShape,
  onLogout: PropTypes.func.isRequired,
};
