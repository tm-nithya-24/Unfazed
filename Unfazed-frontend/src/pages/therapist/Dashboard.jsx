import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Users,
  CalendarDays,
  IndianRupee,
  TrendingUp,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock3,
  Sparkles,
  CalendarCheck,
  Wallet,
  UserRoundPlus
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import PageHeader from "../../components/dashboard/PageHeader";
import StatCard from "../../components/dashboard/StatCard";
import AppointmentCard from "../../components/dashboard/AppointmentCard";
import ActivityFeed from "../../components/dashboard/ActivityFeed";

// Demo data: replace with API data when backend endpoints are ready.

const demoStats = [
  {
    title: "Total clients",
    value: "124",
    change: "12.8%",
    description: "vs. previous month",
    icon: Users,
    accent: "green"
  },
  {
    title: "Sessions this month",
    value: "86",
    change: "8.2%",
    description: "vs. previous month",
    icon: CalendarDays,
    accent: "peach"
  },
  {
    title: "Monthly revenue",
    value: "₹64,500",
    change: "14.5%",
    description: "vs. previous month",
    icon: IndianRupee,
    accent: "lavender"
  },
  {
    title: "Completion rate",
    value: "94%",
    change: "3.4%",
    description: "vs. previous month",
    icon: TrendingUp,
    accent: "blue"
  }
];

const demoAppointments = [
  {
    id: 1,
    client: "Ananya Sharma",
    initials: "AS",
    type: "Individual Therapy",
    time: "10:00 AM",
    duration: "50 min",
    mode: "Online",
    status: "Confirmed"
  },
  {
    id: 2,
    client: "Rahul Mehta",
    initials: "RM",
    type: "Follow-up Session",
    time: "11:30 AM",
    duration: "45 min",
    mode: "In-person",
    status: "Confirmed"
  },
  {
    id: 3,
    client: "Priya Nair",
    initials: "PN",
    type: "Initial Consultation",
    time: "02:00 PM",
    duration: "60 min",
    mode: "Online",
    status: "Pending"
  },
  {
    id: 4,
    client: "Arjun Kumar",
    initials: "AK",
    type: "Individual Therapy",
    time: "04:00 PM",
    duration: "50 min",
    mode: "In-person",
    status: "Confirmed"
  }
];

const demoActivities = [
  {
    id: 1,
    type: "client",
    message: "A new client profile was created.",
    time: "10 minutes ago"
  },
  {
    id: 2,
    type: "payment",
    message: "Payment of ₹2,500 was received.",
    time: "45 minutes ago"
  },
  {
    id: 3,
    type: "appointment",
    message: "An appointment was confirmed.",
    time: "2 hours ago"
  },
  {
    id: 4,
    type: "note",
    message: "A clinical note was updated.",
    time: "Yesterday"
  }
];

const weeklyData = [
  { day: "Mon", sessions: 5 },
  { day: "Tue", sessions: 8 },
  { day: "Wed", sessions: 6 },
  { day: "Thu", sessions: 9 },
  { day: "Fri", sessions: 7 },
  { day: "Sat", sessions: 4 },
  { day: "Sun", sessions: 2 }
];

function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [selectedAppointment, setSelectedAppointment] =
    useState(null);

  const currentDate = useMemo(() => {
    return new Intl.DateTimeFormat("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(new Date());
  }, []);

  const firstName =
    user?.name?.split(" ")[0] ||
    user?.fullName?.split(" ")[0] ||
    "Therapist";

  const maxSessions = Math.max(
    ...weeklyData.map((item) => item.sessions)
  );

  const handleAppointmentAction = (appointment) => {
    setSelectedAppointment(appointment);
  };

  return (
    <div className="dashboard-page">
      {/* Welcome section */}

      <PageHeader
        eyebrow={currentDate}
        title={`Good morning, ${firstName}.`}
        description="Here's an overview of your practice and what's happening today."
        actionLabel="Manage schedule"
        actionIcon={CalendarDays}
        onAction={() => navigate("/dashboard/schedule")}
      />

      {/* Statistics */}

      <section className="dashboard-stats-section">
        <div className="dashboard-stats-grid">
          {demoStats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>
      </section>

      {/* Main dashboard content */}

      <div className="dashboard-main-grid">

        {/* Left content */}

        <div className="dashboard-primary-column">

          {/* Today's appointments */}

          <section className="dashboard-panel appointments-panel">
            <div className="panel-heading">
              <div>
                <span className="section-label">
                  YOUR DAY AT A GLANCE
                </span>

                <h2>Today's sessions</h2>

                <p>
                  You have {demoAppointments.length} scheduled
                  appointments today.
                </p>
              </div>

              <button
                className="panel-link"
                onClick={() =>
                  navigate("/dashboard/schedule")
                }
              >
                View schedule
                <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="appointments-list">
              {demoAppointments.map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  onMoreClick={handleAppointmentAction}
                />
              ))}
            </div>
          </section>

          {/* Weekly performance */}

          <section className="dashboard-panel weekly-panel">
            <div className="panel-heading">
              <div>
                <span className="section-label">
                  PRACTICE OVERVIEW
                </span>

                <h2>Weekly sessions</h2>

                <p>Your appointment activity throughout the week.</p>
              </div>

              <div className="weekly-total">
                <strong>41</strong>
                <span>Sessions</span>
              </div>
            </div>

            <div className="weekly-chart">
              {weeklyData.map((item) => (
                <div className="chart-column" key={item.day}>
                  <span className="chart-value">
                    {item.sessions}
                  </span>

                  <div className="chart-bar-container">
                    <div
                      className="chart-bar"
                      style={{
                        height: `${(item.sessions / maxSessions) * 100}%`
                      }}
                    />
                  </div>

                  <span className="chart-day">
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Right content */}

        <aside className="dashboard-secondary-column">

          {/* Quick actions */}

          <section className="dashboard-panel quick-actions-panel">
            <div className="panel-heading compact">
              <div>
                <span className="section-label">
                  QUICK ACCESS
                </span>

                <h2>Quick actions</h2>
              </div>

              <Sparkles size={19} />
            </div>

            <div className="quick-actions-list">
              <button
                className="quick-action"
                onClick={() => navigate("/dashboard/clients")}
              >
                <span className="quick-action-icon green">
                  <UserRoundPlus size={19} />
                </span>

                <span>
                  <strong>Add a client</strong>
                  <small>Create a new client profile</small>
                </span>

                <ArrowUpRight size={16} />
              </button>

              <button
                className="quick-action"
                onClick={() => navigate("/dashboard/schedule")}
              >
                <span className="quick-action-icon peach">
                  <CalendarCheck size={19} />
                </span>

                <span>
                  <strong>Schedule session</strong>
                  <small>Manage your appointments</small>
                </span>

                <ArrowUpRight size={16} />
              </button>

              <button
                className="quick-action"
                onClick={() => navigate("/dashboard/payments")}
              >
                <span className="quick-action-icon lavender">
                  <Wallet size={19} />
                </span>

                <span>
                  <strong>View payments</strong>
                  <small>Track your practice revenue</small>
                </span>

                <ArrowUpRight size={16} />
              </button>
            </div>
          </section>

          {/* Activity feed */}

          <section className="dashboard-panel activity-panel">
            <div className="panel-heading compact">
              <div>
                <span className="section-label">
                  WHAT'S NEW
                </span>

                <h2>Recent activity</h2>
              </div>

              <Clock3 size={18} />
            </div>

            <ActivityFeed activities={demoActivities} />
          </section>

          {/* Wellbeing card */}

          <section className="wellbeing-card">
            <div className="wellbeing-decoration">
              <Sparkles size={20} />
            </div>

            <span className="section-label">
              A MOMENT FOR YOU
            </span>

            <h3>Your wellbeing matters, too.</h3>

            <p>
              Between supporting others, remember to make
              space for yourself.
            </p>

            <span className="wellbeing-footer">
              Take a breath. You've got this.
            </span>
          </section>

        </aside>
      </div>

      {/* Appointment details dialog */}

      {selectedAppointment && (
        <div
          className="dashboard-modal-backdrop"
          onClick={() => setSelectedAppointment(null)}
        >
          <div
            className="dashboard-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="appointment-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <span className="section-label">
                  APPOINTMENT DETAILS
                </span>

                <h2 id="appointment-modal-title">
                  {selectedAppointment.client}
                </h2>
              </div>

              <button
                onClick={() => setSelectedAppointment(null)}
                aria-label="Close appointment details"
              >
                ×
              </button>
            </div>

            <div className="appointment-detail-list">
              <p>
                <strong>Session:</strong>{" "}
                {selectedAppointment.type}
              </p>

              <p>
                <strong>Time:</strong>{" "}
                {selectedAppointment.time}
              </p>

              <p>
                <strong>Duration:</strong>{" "}
                {selectedAppointment.duration}
              </p>

              <p>
                <strong>Mode:</strong>{" "}
                {selectedAppointment.mode}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {selectedAppointment.status}
              </p>
            </div>

            <button
              className="primary-btn modal-close-button"
              onClick={() => setSelectedAppointment(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Dashboard;