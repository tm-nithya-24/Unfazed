import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  LockKeyhole,
  CreditCard,
  Smartphone,
  Building2,
  CheckCircle2,
  CalendarDays,
  Clock3,
  UserRound,
  Check,
  Info,
} from "lucide-react";

function Payment() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("upi");

  const [billingDetails, setBillingDetails] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});
  const [paymentStatus, setPaymentStatus] = useState("pending");

  // Demo booking information.
  // In production, retrieve this information from the backend.
  const booking = {
    therapist: "Dr. Ananya Sharma",
    specialization: "Clinical Psychologist",
    service: "Individual Therapy Session",
    date: "26 November 2026",
    time: "10:00 AM",
    duration: "60 minutes",
    sessionType: "Online Session",
    amount: 1500,
    tax: 0,
  };

  const totalAmount = booking.amount + booking.tax;

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setBillingDetails((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!billingDetails.name.trim()) {
      newErrors.name = "Please enter your full name.";
    }

    if (!billingDetails.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billingDetails.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!billingDetails.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (!/^[0-9+\-\s]{10,15}$/.test(billingDetails.phone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    /*
      DEMO PAYMENT FLOW

      This only demonstrates the frontend confirmation state.
      It does not process real payments.

      Production integration should:
      1. Send the booking ID to the backend.
      2. Create a payment order on the server.
      3. Open the selected payment gateway.
      4. Verify the gateway response on the server.
      5. Update the booking after verified payment.
    */

    setPaymentStatus("processing");

    window.setTimeout(() => {
      setPaymentStatus("demo-success");
    }, 1200);
  };

  const handleReturnToPortal = () => {
    navigate(`/client/${slug}`);
  };

  // Payment confirmation screen
  if (paymentStatus === "demo-success") {
    return (
      <div className="client-payment-page">
        <div className="payment-success-card">
          <div className="payment-success-icon">
            <CheckCircle2 size={55} />
          </div>

          <span className="payment-success-label">
            DEMO TRANSACTION
          </span>

          <h1>Payment demonstration completed!</h1>

          <p>
            Your payment interface has successfully completed its
            demonstration flow. No real payment was collected.
          </p>

          <div className="payment-success-details">
            <div>
              <span>Therapist</span>
              <strong>{booking.therapist}</strong>
            </div>

            <div>
              <span>Session</span>
              <strong>{booking.service}</strong>
            </div>

            <div>
              <span>Appointment date</span>
              <strong>{booking.date}</strong>
            </div>

            <div>
              <span>Demonstration amount</span>
              <strong>
                ₹{totalAmount.toLocaleString("en-IN")}
              </strong>
            </div>

            <div>
              <span>Payment status</span>
              <strong className="demo-payment-status">
                Demo only — not paid
              </strong>
            </div>
          </div>

          <button
            className="payment-primary-button"
            onClick={handleReturnToPortal}
          >
            Return to client portal
            <ArrowRight size={17} />
          </button>

          <p className="payment-success-note">
            <Info size={15} />
            Connect a verified payment gateway before accepting
            real transactions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="client-payment-page">

      {/* Header */}

      <header className="client-payment-header">
        <Link to={`/client/${slug}`} className="payment-brand">
          UNFAZED<span>.</span>
        </Link>

        <div className="payment-secure-label">
          <LockKeyhole size={15} />
          Secure checkout
        </div>
      </header>

      <main className="client-payment-container">

        {/* Page Heading */}

        <div className="payment-page-heading">
          <Link
            to={`/client/${slug}/book`}
            className="payment-back-link"
          >
            <ArrowLeft size={16} />
            Back to booking
          </Link>

          <span className="payment-eyebrow">
            COMPLETE YOUR BOOKING
          </span>

          <h1>Confirm & Pay</h1>

          <p>
            You're one step closer to taking care of your wellbeing.
          </p>
        </div>

        <form onSubmit={handlePayment}>
          <div className="payment-main-grid">

            {/* Left Column */}

            <div className="payment-form-column">

              {/* Billing Details */}

              <section className="payment-panel">
                <div className="payment-panel-heading">
                  <div className="payment-step-number">01</div>

                  <div>
                    <h2>Billing Information</h2>
                    <p>
                      Enter your details for the booking confirmation.
                    </p>
                  </div>
                </div>

                <div className="payment-form-fields">

                  <div className="payment-field">
                    <label htmlFor="name">
                      Full name
                    </label>

                    <input
                      id="name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={billingDetails.name}
                      onChange={handleInputChange}
                    />

                    {errors.name && (
                      <span className="payment-error">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="payment-field">
                    <label htmlFor="email">
                      Email address
                    </label>

                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={billingDetails.email}
                      onChange={handleInputChange}
                    />

                    {errors.email && (
                      <span className="payment-error">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="payment-field">
                    <label htmlFor="phone">
                      Phone number
                    </label>

                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      placeholder="+91 98765 43210"
                      value={billingDetails.phone}
                      onChange={handleInputChange}
                    />

                    {errors.phone && (
                      <span className="payment-error">
                        {errors.phone}
                      </span>
                    )}
                  </div>

                </div>
              </section>

              {/* Payment Methods */}

              <section className="payment-panel">
                <div className="payment-panel-heading">
                  <div className="payment-step-number">02</div>

                  <div>
                    <h2>Payment Method</h2>
                    <p>
                      Choose your preferred payment method.
                    </p>
                  </div>
                </div>

                <div className="payment-method-list">

                  <button
                    type="button"
                    className={`payment-method ${
                      paymentMethod === "upi" ? "selected" : ""
                    }`}
                    onClick={() => setPaymentMethod("upi")}
                  >
                    <div className="payment-method-icon">
                      <Smartphone size={21} />
                    </div>

                    <div className="payment-method-info">
                      <strong>UPI Payment</strong>
                      <span>Google Pay, PhonePe, Paytm and more</span>
                    </div>

                    <span className="payment-radio">
                      {paymentMethod === "upi" && <Check size={13} />}
                    </span>
                  </button>

                  <button
                    type="button"
                    className={`payment-method ${
                      paymentMethod === "card" ? "selected" : ""
                    }`}
                    onClick={() => setPaymentMethod("card")}
                  >
                    <div className="payment-method-icon">
                      <CreditCard size={21} />
                    </div>

                    <div className="payment-method-info">
                      <strong>Credit / Debit Card</strong>
                      <span>Visa, Mastercard and other supported cards</span>
                    </div>

                    <span className="payment-radio">
                      {paymentMethod === "card" && <Check size={13} />}
                    </span>
                  </button>

                  <button
                    type="button"
                    className={`payment-method ${
                      paymentMethod === "netbanking" ? "selected" : ""
                    }`}
                    onClick={() => setPaymentMethod("netbanking")}
                  >
                    <div className="payment-method-icon">
                      <Building2 size={21} />
                    </div>

                    <div className="payment-method-info">
                      <strong>Net Banking</strong>
                      <span>Pay directly through your bank</span>
                    </div>

                    <span className="payment-radio">
                      {paymentMethod === "netbanking" && (
                        <Check size={13} />
                      )}
                    </span>
                  </button>

                </div>

                <div className="payment-demo-notice">
                  <Info size={17} />

                  <p>
                    Payment gateway integration is pending.
                    No actual payment will be processed in this demo.
                  </p>
                </div>
              </section>

              {/* Security Information */}

              <div className="payment-security-note">
                <ShieldCheck size={22} />

                <div>
                  <strong>Your information matters</strong>

                  <p>
                    UNFAZED is designed with privacy and secure
                    payment workflows in mind. Actual payment
                    security requires verified gateway integration.
                  </p>
                </div>
              </div>

            </div>

            {/* Right Column: Booking Summary */}

            <aside className="payment-summary-column">
              <div className="payment-summary-card">

                <div className="payment-summary-heading">
                  <h2>Booking Summary</h2>
                  <span>Review details</span>
                </div>

                {/* Therapist */}

                <div className="payment-therapist">
                  <div className="payment-therapist-avatar">
                    <UserRound size={25} />
                  </div>

                  <div>
                    <strong>{booking.therapist}</strong>
                    <span>{booking.specialization}</span>
                  </div>
                </div>

                <div className="payment-summary-divider" />

                {/* Session Details */}

                <div className="payment-session-details">
                  <div>
                    <CalendarDays size={17} />

                    <div>
                      <span>Appointment date</span>
                      <strong>{booking.date}</strong>
                    </div>
                  </div>

                  <div>
                    <Clock3 size={17} />

                    <div>
                      <span>Session time</span>
                      <strong>{booking.time}</strong>
                    </div>
                  </div>

                  <div>
                    <UserRound size={17} />

                    <div>
                      <span>Session type</span>
                      <strong>{booking.sessionType}</strong>
                    </div>
                  </div>
                </div>

                <div className="payment-summary-divider" />

                <div className="payment-service-info">
                  <span>Selected service</span>
                  <strong>{booking.service}</strong>
                  <small>{booking.duration}</small>
                </div>

                <div className="payment-summary-divider" />

                {/* Price Breakdown */}

                <div className="payment-price-row">
                  <span>Session fee</span>

                  <strong>
                    ₹{booking.amount.toLocaleString("en-IN")}
                  </strong>
                </div>

                <div className="payment-price-row">
                  <span>Additional taxes</span>

                  <strong>
                    ₹{booking.tax.toLocaleString("en-IN")}
                  </strong>
                </div>

                <div className="payment-summary-divider" />

                <div className="payment-total-row">
                  <span>Total payable</span>

                  <strong>
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </strong>
                </div>

                <button
                  type="submit"
                  className="payment-primary-button"
                  disabled={paymentStatus === "processing"}
                >
                  {paymentStatus === "processing" ? (
                    <>
                      Processing demonstration...
                    </>
                  ) : (
                    <>
                      Continue to Payment
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>

                <div className="payment-secure-footer">
                  <LockKeyhole size={14} />

                  <span>Secure checkout demonstration</span>
                </div>

              </div>

              <div className="payment-help-card">
                <h4>Need help?</h4>

                <p>
                  If you have questions about your booking or payment,
                  contact our support team.
                </p>

                <a href="mailto:support@unfazed.com">
                  Contact support
                </a>
              </div>
            </aside>

          </div>
        </form>

        <footer className="client-payment-footer">
          <p>
            © {new Date().getFullYear()} UNFAZED. All rights reserved.
          </p>

          <span>Built for better practice management.</span>
        </footer>

      </main>
    </div>
  );
}

export default Payment;