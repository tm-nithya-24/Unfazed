import {
  CalendarDays,
  Clock3,
  ArrowRight,
  Heart,
  Leaf,
  Sparkles,
  MessageCircle,
  CreditCard,
  Flower2
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

function ClientDashboard() {
  const { user } = useAuth();

  const clientName =
    user?.fullName || user?.name || "there";

  const firstName = clientName.split(" ")[0];

  // Temporary demonstration data.
  // We will replace this with API data later.
  const nextSession = null;

  const quickActions = [
    {
      title: "My sessions",
      description: "View your upcoming appointments.",
      icon: CalendarDays,
      link: "/client/dashboard/sessions"
    },
    {
      title: "Messages",
      description: "Stay connected with your therapist.",
      icon: MessageCircle,
      link: "/client/dashboard/messages"
    },
    {
      title: "Payments",
      description: "View your payment information.",
      icon: CreditCard,
      link: "/client/dashboard/payments"
    }
  ];

  return (
    <div className="client-dashboard-page">

      {/* Welcome section */}
      <section className="client-welcome-card">

        <div className="client-welcome-content">

          <span className="client-welcome-label">
            A SPACE FOR YOU
          </span>

          <h1>
            Welcome back, {firstName}.
          </h1>

          <p>
            Every step you take towards understanding yourself
            matters. Take a breath, slow down, and give yourself
            the space you deserve.
          </p>

          <div className="client-welcome-note">
            <Sparkles size={17} />
            <span>
              Your journey doesn't have to be perfect.
            </span>
          </div>

        </div>

        <div className="client-welcome-decoration">
          <div className="client-decoration-circle">
            <Flower2 size={65} strokeWidth={1} />
          </div>
        </div>

      </section>

      {/* Overview heading */}
      <section className="client-section-heading">
        <div>
          <span className="client-section-eyebrow">
            YOUR OVERVIEW
          </span>

          <h2>Your wellbeing at a glance</h2>

          <p>
            Everything you need for your journey, in one place.
          </p>
        </div>
      </section>

      {/* Session and journey cards */}
      <section className="client-overview-grid">

        <div className="client-next-session-card">

          <div className="client-card-top">
            <div className="client-card-icon">
              <CalendarDays size={21} />
            </div>

            <span className="client-status-badge">
              {nextSession ? "UPCOMING" : "NO SESSION"}
            </span>
          </div>

          <h3>Next session</h3>

          {nextSession ? (
            <>
              <p>
                Your next appointment details will appear here.
              </p>

              <div className="client-session-details">
                <CalendarDays size={17} />
                <span>Session date</span>
              </div>

              <div className="client-session-details">
                <Clock3 size={17} />
                <span>Session time</span>
              </div>
            </>
          ) : (
            <>
              <p>
                You don't have an upcoming session scheduled yet.
                When an appointment is confirmed, you will see
                the details here.
              </p>

              <div className="client-empty-session">
                <Leaf size={23} />
                <span>
                  Your next step begins whenever you're ready.
                </span>
              </div>
            </>
          )}

        </div>

        <div className="client-journey-card">

          <div className="client-card-icon journey-icon">
            <Heart size={21} />
          </div>

          <span className="client-journey-label">
            A GENTLE REMINDER
          </span>

          <h3>You deserve to feel heard.</h3>

          <p>
            Your wellbeing journey is personal. Give yourself
            permission to grow at your own pace.
          </p>

          <div className="client-journey-decoration">
            <Sparkles size={25} />
          </div>

        </div>

      </section>

      {/* Quick actions */}
      <section className="client-quick-section">

        <div className="client-section-heading">
          <div>
            <span className="client-section-eyebrow">
              QUICK ACCESS
            </span>

            <h2>Where would you like to go?</h2>

            <p>
              Access your important information quickly.
            </p>
          </div>
        </div>

        <div className="client-quick-grid">

          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <a
                href={action.link}
                className="client-quick-card"
                key={action.title}
              >
                <div className="client-quick-icon">
                  <Icon size={22} />
                </div>

                <div className="client-quick-text">
                  <h3>{action.title}</h3>
                  <p>{action.description}</p>
                </div>

                <ArrowRight
                  size={19}
                  className="client-quick-arrow"
                />
              </a>
            );
          })}

        </div>

      </section>

      {/* Closing message */}
      <section className="client-bottom-message">

        <div className="client-bottom-icon">
          <Heart size={22} />
        </div>

        <div>
          <h3>Remember to be kind to yourself.</h3>

          <p>
            Progress isn't always visible. Sometimes simply
            showing up for yourself is enough.
          </p>
        </div>

      </section>

    </div>
  );
}

export default ClientDashboard;