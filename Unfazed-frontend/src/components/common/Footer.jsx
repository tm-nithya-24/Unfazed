import { Link } from "react-router-dom";

import {
  Globe,
  Mail,
  ArrowUpRight,
} from "lucide-react";

function Footer() {
  return (
    <footer className="public-footer">
      <div className="footer-main">

        <div className="footer-brand">
          <Link to="/" className="brand-logo">
            UNFAZED<span>.</span>
          </Link>

          <p>
            A thoughtful workspace designed to help therapy
            professionals manage their practice with clarity.
          </p>
        </div>

        <div className="footer-links">
          <h4>Platform</h4>
          <Link to="/login">Log in</Link>
          <Link to="/register">Get started</Link>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <a href="/#features">Features</a>
          <a href="/#how-it-works">How it works</a>
        </div>

        <div className="footer-links">
          <h4>Connect</h4>

          <a href="mailto:hello@unfazed.com">
            <Mail size={17} />
            <span>Email</span>
          </a>

          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            <Globe size={17} />
            <span>Instagram</span>
          </a>

          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            <ArrowUpRight size={17} />
            <span>LinkedIn</span>
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} UNFAZED. All rights reserved.
        </p>

        <span>Built for better practice management.</span>
      </div>
    </footer>
  );
}

export default Footer;