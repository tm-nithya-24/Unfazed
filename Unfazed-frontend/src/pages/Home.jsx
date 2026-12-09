import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import Hero from "../components/profile/Hero";
import Features from "../components/profile/Features";
import HowItWorks from "../components/profile/HowItWorks";

function Home() {

  return (

    <>
      <Navbar/>

      <main>

        <Hero/>

        <div className="highlights">
          <span>ONE CONNECTED PRACTICE</span>
          <strong>Scheduling</strong>
          <strong>Client management</strong>
          <strong>Clinical notes</strong>
          <strong>Payments</strong>
          <strong>Analytics</strong>
        </div>

        <Features/>

        <HowItWorks/>

        <section className="privacy-section">

          <div>
            <span className="section-label">
              BUILT AROUND TRUST
            </span>

            <h2>Their story deserves a safe space.</h2>

            <p>
              Care is personal. Your workspace should respect that —
              with clear boundaries between your clinical reflections
              and what you share with clients.
            </p>
          </div>

        </section>

        <section className="final-cta">

          <span className="section-label">
            MAKE ROOM FOR WHAT MATTERS
          </span>

          <h2>A thriving practice. A little more peace.</h2>

          <p>
            Bring your practice together, so you can be
            more present for your clients — and yourself.
          </p>

          <a href="/register" className="primary-btn">
            Create your practice ↗
          </a>

        </section>

      </main>

      <Footer/>

    </>

  );

}

export default Home;