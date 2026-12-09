import { Link } from "react-router-dom";

function AuthLayout({ children, heading, description }) {
  return (
    <div className="auth-layout">
      <aside className="auth-brand-panel">
        <Link to="/" className="brand-logo">
          UNFAZED<span>.</span>
        </Link>

        <div className="auth-brand-content">
          <span className="section-label">
            A CALMER WAY TO WORK
          </span>

          <h1>
            More time for people.
            <br />
            Less time on paperwork.
          </h1>

          <p>
            Bring your therapy practice together in one
            thoughtfully designed workspace.
          </p>
        </div>

        <span className="auth-brand-caption">
          Your practice deserves a better workspace.
        </span>
      </aside>

      <main className="auth-form-panel">
        <div className="auth-form-wrapper">
          <div className="auth-form-heading">
            <h2>{heading}</h2>
            <p>{description}</p>
          </div>

          {children}
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;