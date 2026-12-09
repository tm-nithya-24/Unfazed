import { useParams, Link } from "react-router-dom";
import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  Video,
  ShieldCheck,
  Heart
} from "lucide-react";

function ClientPortal() {

  const { slug } = useParams();

  // Temporary therapist profile data
  const therapist = {
    name: "Dr. Ananya Sharma",
    specialization: "Individual Therapy · Cognitive Behavioural Therapy",
    experience: "8+ Years Experience",
    location: "Online Consultation",
    description:
      "A safe and welcoming space to understand yourself, build emotional strength and move forward at your own pace.",
    services: [
      {
        name: "Individual Therapy",
        duration: "50 minutes",
        price: "₹1,500"
      },
      {
        name: "Follow-up Session",
        duration: "45 minutes",
        price: "₹1,200"
      },
      {
        name: "Initial Consultation",
        duration: "60 minutes",
        price: "₹2,000"
      }
    ]
  };

  return (
    <div className="client-portal">

      {/* NAVBAR */}

      <nav className="portal-navbar">

        <Link to="/" className="brand-logo">
          unfazed
        </Link>

        <span>Welcome to my practice</span>

        <Link to={`/${slug}/book`} className="primary-btn">
          Book a session <ArrowUpRight size={16}/>
        </Link>

      </nav>


      {/* HERO */}

      <section className="portal-hero">

        <div className="portal-hero-content">

          <span className="section-label">
            YOUR SPACE TO BEGIN
          </span>

          <h1>
            A space to feel heard.
          </h1>

          <h3>{therapist.name}</h3>

          <p className="specialization">
            {therapist.specialization}
          </p>

          <p className="portal-description">
            {therapist.description}
          </p>

          <div className="therapist-details">

            <span>
              <Heart size={15}/>
              {therapist.experience}
            </span>

            <span>
              <Video size={15}/>
              {therapist.location}
            </span>

          </div>

          <Link to={`/${slug}/book`} className="primary-btn">
            Find a time for yourself
            <ArrowUpRight size={16}/>
          </Link>

        </div>

        <div className="portal-hero-visual">

          <div className="profile-placeholder">
            <Heart size={65}/>
            <span>A little space for you</span>
          </div>

        </div>

      </section>


      {/* SERVICES */}

      <section className="portal-services container">

        <span className="section-label">
          HOW I CAN SUPPORT YOU
        </span>

        <h2>
          Find the support<br/>you need.
        </h2>

        <div className="service-grid">

          {therapist.services.map((service, index) => (

            <div className="service-card" key={index}>

              <div className="service-icon">
                <Heart size={22}/>
              </div>

              <h3>{service.name}</h3>

              <p>
                Personalised support in a safe,
                confidential environment.
              </p>

              <div className="service-info">

                <span>
                  <Clock size={14}/>
                  {service.duration}
                </span>

                <strong>{service.price}</strong>

              </div>

              <Link
                to={`/${slug}/book`}
                className="service-link"
              >
                Book this session
                <ArrowUpRight size={15}/>
              </Link>

            </div>

          ))}

        </div>

      </section>


      {/* TRUST SECTION */}

      <section className="portal-trust">

        <ShieldCheck size={40}/>

        <span className="section-label">
          YOUR PRIVACY MATTERS
        </span>

        <h2>
          Your story deserves<br/>
          a safe space.
        </h2>

        <p>
          Your personal information and clinical
          conversations deserve care, respect and
          appropriate privacy protections.
        </p>

      </section>


      {/* CTA */}

      <section className="portal-cta">

        <span className="section-label">
          TAKE THE FIRST STEP
        </span>

        <h2>
          You don't have to figure<br/>
          everything out alone.
        </h2>

        <p>
          Whenever you're ready, I'm here to help.
        </p>

        <Link to={`/${slug}/book`} className="primary-btn">
          Book your session <ArrowUpRight size={16}/>
        </Link>

      </section>


      {/* FOOTER */}

      <footer className="portal-footer">

        <h2>unfazed</h2>

        <p>A calmer way to begin your journey.</p>

        <span>Powered by Unfazed · © 2026</span>

      </footer>

    </div>
  );
}

export default ClientPortal;