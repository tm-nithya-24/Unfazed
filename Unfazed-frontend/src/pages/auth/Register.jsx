import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
  CheckCircle2,
  UserRound,
  BriefcaseBusiness,
  LockKeyhole,
  Mail,
  User,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "therapist",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const passwordStrength = () => {
    const password = formData.password;

    if (!password) return 0;

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    return score;
  };

  const getPasswordLabel = () => {
    const strength = passwordStrength();

    if (strength <= 1) return "Weak";
    if (strength === 2) return "Fair";
    if (strength === 3) return "Good";

    return "Strong";
  };

  const validateForm = () => {
    if (formData.fullName.trim().length < 3) {
      return "Please enter your full name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      return "Please enter a valid email address.";
    }

    if (formData.password.length < 8) {
      return "Password must contain at least 8 characters.";
    }

    if (formData.password !== formData.confirmPassword) {
      return "Your passwords do not match.";
    }

    return "";
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      await register({
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        role: formData.role,
      });

      setSuccess("Your account has been created successfully.");

      // Therapist and client experiences have different routes.
      if (formData.role === "therapist") {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to create your account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      {/* LEFT BRANDING PANEL */}

      <section className="register-brand-panel">

        <Link to="/" className="register-logo">
          UNFAZED<span>.</span>
        </Link>

        <div className="register-brand-content">

          <span className="register-brand-eyebrow">
            A BETTER WAY TO PRACTICE
          </span>

          <h1>
            Make space for
            <br />
            <span>meaningful</span>
            <br />
            connections.
          </h1>

          <p>
            A thoughtful platform designed to simplify your
            therapy practice and create a more connected
            experience for everyone.
          </p>

          <div className="register-brand-features">

            <div>
              <span className="register-feature-icon">
                <HeartHandshake size={19} />
              </span>

              <div>
                <strong>Human-centered care</strong>
                <small>Keep your focus where it matters most.</small>
              </div>
            </div>

            <div>
              <span className="register-feature-icon">
                <ShieldCheck size={19} />
              </span>

              <div>
                <strong>Thoughtful practice management</strong>
                <small>Organize your professional workspace.</small>
              </div>
            </div>

          </div>
        </div>

        <div className="register-brand-bottom">
          <span>Built for better practice management.</span>
          <span>© {new Date().getFullYear()} UNFAZED</span>
        </div>

        <div className="register-decoration decoration-one" />
        <div className="register-decoration decoration-two" />

      </section>

      {/* RIGHT REGISTRATION PANEL */}

      <section className="register-form-panel">

        <div className="register-form-wrapper">

          <div className="register-mobile-logo">
            <Link to="/" className="register-logo">
              UNFAZED<span>.</span>
            </Link>
          </div>

          <div className="register-heading">

            <span className="register-step-label">
              GET STARTED
            </span>

            <h2>Create your account</h2>

            <p>
              Start your journey with UNFAZED.
              Set up your account in just a few steps.
            </p>

          </div>

          {/* ACCOUNT TYPE */}

          <div className="register-role-section">

            <label className="register-field-label">
              I want to join as
            </label>

            <div className="register-role-options">

              <button
                type="button"
                className={`register-role-card ${
                  formData.role === "therapist" ? "selected" : ""
                }`}
                onClick={() =>
                  setFormData((previous) => ({
                    ...previous,
                    role: "therapist",
                  }))
                }
              >

                <span className="register-role-icon">
                  <BriefcaseBusiness size={20} />
                </span>

                <span>
                  <strong>Therapist</strong>
                  <small>Manage your practice</small>
                </span>

                <span className="register-role-radio">
                  {formData.role === "therapist" && (
                    <CheckCircle2 size={17} />
                  )}
                </span>

              </button>

              <button
                type="button"
                className={`register-role-card ${
                  formData.role === "client" ? "selected" : ""
                }`}
                onClick={() =>
                  setFormData((previous) => ({
                    ...previous,
                    role: "client",
                  }))
                }
              >

                <span className="register-role-icon">
                  <UserRound size={20} />
                </span>

                <span>
                  <strong>Client</strong>
                  <small>Access therapy services</small>
                </span>

                <span className="register-role-radio">
                  {formData.role === "client" && (
                    <CheckCircle2 size={17} />
                  )}
                </span>

              </button>

            </div>
          </div>

          {/* REGISTRATION FORM */}

          <form onSubmit={handleRegister} className="register-form">

            <div className="register-input-group">

              <label htmlFor="fullName">
                Full name
              </label>

              <div className="register-input-wrapper">
                <User size={18} />

                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>

            </div>

            <div className="register-input-group">

              <label htmlFor="email">
                Email address
              </label>

              <div className="register-input-wrapper">
                <Mail size={18} />

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

            </div>

            <div className="register-input-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="register-input-wrapper">
                <LockKeyhole size={18} />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>

              {formData.password && (
                <div className="password-strength">

                  <div className="password-strength-bars">
                    {[1, 2, 3, 4].map((level) => (
                      <span
                        key={level}
                        className={
                          passwordStrength() >= level
                            ? `strength-${passwordStrength()}`
                            : ""
                        }
                      />
                    ))}
                  </div>

                  <small>
                    Password strength: {getPasswordLabel()}
                  </small>

                </div>
              )}

            </div>

            <div className="register-input-group">

              <label htmlFor="confirmPassword">
                Confirm password
              </label>

              <div className="register-input-wrapper">
                <LockKeyhole size={18} />

                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>

            </div>

            {error && (
              <div className="register-error-message">
                {error}
              </div>
            )}

            {success && (
              <div className="register-success-message">
                {success}
              </div>
            )}

            <button
              type="submit"
              className="register-submit-button"
              disabled={loading}
            >

              {loading ? (
                <>
                  Creating your account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight size={18} />
                </>
              )}

            </button>

          </form>

          <div className="register-divider">
            <span>Already part of UNFAZED?</span>
          </div>

          <p className="register-login-link">
            Already have an account?
            <Link to="/login"> Sign in</Link>
          </p>

          <div className="register-privacy-note">
            <ShieldCheck size={15} />
            Your account information is handled securely.
          </div>

        </div>

      </section>

    </div>
  );
}

export default Register;