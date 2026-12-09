import { useState } from "react";
import "./Login.css";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  Eye,
  EyeOff,
  Leaf,
  ArrowRight,
  ShieldCheck,
  Mail,
  LockKeyhole,
  HeartHandshake
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");
  };

  // Handle login submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const user = await login({
        email,
        password
      });

      // Redirect according to account role
      if (user.role === "therapist") {
        navigate("/dashboard", { replace: true });
      } else if (user.role === "client") {
        navigate("/client/dashboard", { replace: true });
      } else {
        setError("Your account has an invalid user role.");
      }

    } catch (err) {
      console.error("Login error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to sign in. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="unfazed-login">

      {/* LEFT BRANDING PANEL */}
      <section className="login-brand-panel">

        <div className="login-brand-decoration"></div>

        <Link to="/" className="login-brand-logo">
          UNFAZED<span>.</span>
        </Link>

        <div className="login-brand-content">

          <div className="login-brand-tag">
            A SPACE TO GROW
          </div>

          <h1>
            Your journey
            <br />
            towards <em>wellbeing</em>
            <br />
            begins here.
          </h1>

          <p className="login-brand-description">
            A thoughtful space designed to help therapists
            and clients connect, grow, and make meaningful
            progress together.
          </p>

          <div className="login-brand-features">

            <div className="login-feature">
              <div className="login-feature-icon">
                <HeartHandshake size={25} />
              </div>

              <div>
                <h3>Human-centered care</h3>
                <p>
                  Keep your focus where it matters most.
                </p>
              </div>
            </div>

            <div className="login-feature">
              <div className="login-feature-icon">
                <ShieldCheck size={25} />
              </div>

              <div>
                <h3>Thoughtful practice management</h3>
                <p>
                  Organize your professional workspace.
                </p>
              </div>
            </div>

          </div>
        </div>

        <div className="login-brand-footer">
          <ShieldCheck size={16} />
          <span>
            Your privacy and wellbeing matter to us.
          </span>
        </div>

      </section>


      {/* RIGHT LOGIN PANEL */}
      <section className="login-form-panel">

        <div className="login-form-container">

          <div className="login-eyebrow">
            WELCOME BACK
          </div>

          <h2>
            Sign in to your account
          </h2>

          <p className="login-subtitle">
            Enter your details to access your personal
            workspace.
          </p>


          <form onSubmit={handleSubmit}>

            {/* EMAIL */}
            <div className="login-field">

              <label htmlFor="email">
                Email address
              </label>

              <div className="login-input-wrapper">
                <Mail size={20} />

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

            </div>


            {/* PASSWORD */}
            <div className="login-field">

              <label htmlFor="password">
                Password
              </label>

              <div className="login-input-wrapper">
                <LockKeyhole size={20} />

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

            </div>


            {/* REMEMBER ME / FORGOT PASSWORD */}
            <div className="login-options">

              <label className="login-remember">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) =>
                    setRememberMe(e.target.checked)
                  }
                />

                <span>Remember me</span>
              </label>

              <Link
                to="/forgot-password"
                className="login-forgot-link"
              >
                Forgot password?
              </Link>

            </div>


            {/* ERROR */}
            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}


            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="login-submit-button"
              disabled={loading}
            >
              {loading ? (
                <span>Signing in...</span>
              ) : (
                <>
                  <span>Sign in</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>

          </form>


          {/* REGISTER LINK */}
          <div className="login-register-link">
            Don't have an account?

            <Link to="/register">
              Create an account
            </Link>
          </div>


          {/* FOOTER */}
          <div className="login-form-footer">
            <ShieldCheck
              size={15}
              style={{
                verticalAlign: "middle",
                marginRight: "7px"
              }}
            />

            Secure access to your UNFAZED workspace.
          </div>

        </div>

      </section>

    </div>
  );
}

export default Login;