import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="public-navbar">
      <div className="public-navbar-inner">
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          UNFAZED<span>.</span>
        </Link>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`public-nav ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <a href="/#features" onClick={closeMenu}>
            Features
          </a>

          <a href="/#how-it-works" onClick={closeMenu}>
            How it works
          </a>

          <div className="nav-actions">
            <Link
              to="/login"
              className="nav-login"
              onClick={closeMenu}
            >
              Log in
            </Link>

            <Link
              to="/register"
              className="nav-register"
              onClick={closeMenu}
            >
              Get started
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;