import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import DashboardPreview from "./DashboardPreview";

function Hero() {

  return (

    <section className="hero-section" id="why">

      <div className="hero-content">

        <span className="section-label">
          A LITTLE LESS ADMIN. A LOT MORE CARE.
        </span>

        <h1>
          Your practice,<br/>
          without the<br/>
          overwhelm.
        </h1>

        <h3>
          More space for the work that matters.
        </h3>

        <p>
          Scheduling, clients, notes and payments —
          together in one calm workspace.
          Thoughtfully built for therapists in India.
        </p>

        <div className="hero-actions">

          <Link to="/register" className="primary-btn">
            Create your practice
            <ArrowUpRight size={16}/>
          </Link>

          <a href="#features" className="secondary-btn">
            Explore the platform
          </a>

        </div>

        <div className="hero-note">
          <Check size={14}/>
          Your brand. Your clients. Your way.
        </div>

      </div>

      <div className="hero-visual">

        <DashboardPreview/>

        <span className="hero-caption">
          A calmer day starts here.
        </span>

      </div>

    </section>

  );

}

export default Hero;