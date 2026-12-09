import { CalendarDays, Clock, User } from "lucide-react";

function BookingPage() {
  return (
    <div style={{ padding: "40px", maxWidth: "900px", margin: "auto" }}>

      <span className="section-label">BOOK YOUR SESSION</span>

      <h1 style={{ fontFamily: "var(--heading-font)", marginTop: "15px" }}>
        Find a time for yourself.
      </h1>

      <p style={{ color: "var(--muted)", marginTop: "10px" }}>
        Choose a session and schedule your appointment.
      </p>

      <div className="feature-card green" style={{ marginTop: "30px" }}>

        <h2>Appointment Details</h2>

        <form style={{ marginTop: "25px" }}>

          <label>Full Name</label>
          <input type="text" placeholder="Enter your name" required />

          <br /><br />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <br /><br />

          <label>Session Type</label>
          <select required>
            <option value="">Select a session</option>
            <option>Individual Therapy</option>
            <option>Online Consultation</option>
            <option>Follow-up Session</option>
          </select>

          <br /><br />

          <label>Appointment Date</label>
          <input type="date" required />

          <br /><br />

          <label>Preferred Time</label>
          <select required>
            <option value="">Select a time</option>
            <option>10:00 AM</option>
            <option>12:00 PM</option>
            <option>03:00 PM</option>
            <option>05:00 PM</option>
          </select>

          <br /><br />

          <button type="submit" className="primary-btn">
            <CalendarDays size={16} />
            Request Appointment
          </button>

        </form>

      </div>

    </div>
  );
}

export default BookingPage;