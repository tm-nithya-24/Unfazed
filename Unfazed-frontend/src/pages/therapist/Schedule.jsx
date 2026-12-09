import { useMemo, useState } from "react";

import {
  CalendarDays,
  Clock,
  CheckCircle2,
  Plus,
  Video,
  MapPin,
  MoreHorizontal,
  Pencil,
  XCircle,
  CalendarCheck,
  Users
} from "lucide-react";

import PageHeader from "../../components/dashboard/PageHeader";
import StatCard from "../../components/dashboard/StatCard";

import CalendarView from "../../components/schedule/CalendarView";
import AppointmentModal from "../../components/schedule/AppointmentModal";

// Fictional client records for frontend development.

const demoClients = [
  {
    id: "1",
    name: "Ananya Sharma"
  },
  {
    id: "2",
    name: "Rahul Mehta"
  },
  {
    id: "3",
    name: "Priya Nair"
  },
  {
    id: "4",
    name: "Arjun Kumar"
  },
  {
    id: "5",
    name: "Meera Reddy"
  },
  {
    id: "6",
    name: "Karan Shah"
  }
];

const createDate = (offset) => {
  const date = new Date();

  date.setDate(date.getDate() + offset);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Fictional demo appointments.

const initialAppointments = [
  {
    id: "APT-1001",
    clientName: "Ananya Sharma",
    date: createDate(0),
    time: "10:00",
    duration: 60,
    type: "Individual Therapy",
    mode: "Online",
    status: "Scheduled",
    notes: "Regular appointment."
  },
  {
    id: "APT-1002",
    clientName: "Rahul Mehta",
    date: createDate(0),
    time: "12:00",
    duration: 45,
    type: "Follow-up Session",
    mode: "In-person",
    status: "Scheduled",
    notes: "Follow-up appointment."
  },
  {
    id: "APT-1003",
    clientName: "Priya Nair",
    date: createDate(0),
    time: "15:00",
    duration: 60,
    type: "Individual Therapy",
    mode: "Online",
    status: "Completed",
    notes: "Session completed."
  },
  {
    id: "APT-1004",
    clientName: "Arjun Kumar",
    date: createDate(1),
    time: "11:00",
    duration: 60,
    type: "Couples Therapy",
    mode: "In-person",
    status: "Scheduled",
    notes: ""
  },
  {
    id: "APT-1005",
    clientName: "Meera Reddy",
    date: createDate(2),
    time: "14:00",
    duration: 45,
    type: "Initial Consultation",
    mode: "Online",
    status: "Scheduled",
    notes: ""
  },
  {
    id: "APT-1006",
    clientName: "Karan Shah",
    date: createDate(3),
    time: "16:00",
    duration: 60,
    type: "Follow-up Session",
    mode: "In-person",
    status: "Cancelled",
    notes: "Cancelled by client."
  },
  {
    id: "APT-1007",
    clientName: "Ananya Sharma",
    date: createDate(5),
    time: "10:30",
    duration: 60,
    type: "Individual Therapy",
    mode: "Online",
    status: "Scheduled",
    notes: ""
  }
];

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDisplayDate(dateString) {
  if (!dateString) return "";

  return new Date(
    `${dateString}T00:00:00`
  ).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function formatTime(time) {
  if (!time) return "";

  const [hours, minutes] = time.split(":");

  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });
}

function Schedule() {
  const today = new Date();

  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [selectedDate, setSelectedDate] = useState(today);

  const [appointments, setAppointments] = useState(
    initialAppointments
  );

  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);

  const [editingAppointment, setEditingAppointment] =
    useState(null);

  const [notice, setNotice] = useState("");

  const selectedDateKey = formatDateKey(selectedDate);

  const selectedDateAppointments = useMemo(() => {
    return appointments
      .filter(
        (appointment) =>
          appointment.date === selectedDateKey
      )
      .filter(
        (appointment) =>
          statusFilter === "All" ||
          appointment.status === statusFilter
      )
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [appointments, selectedDateKey, statusFilter]);

  const monthAppointments = useMemo(() => {
    return appointments.filter((appointment) => {
      const appointmentDate = new Date(
        `${appointment.date}T00:00:00`
      );

      return (
        appointmentDate.getMonth() === currentDate.getMonth() &&
        appointmentDate.getFullYear() === currentDate.getFullYear()
      );
    });
  }, [appointments, currentDate]);

  const totalAppointments = monthAppointments.length;

  const scheduledAppointments = monthAppointments.filter(
    (appointment) => appointment.status === "Scheduled"
  ).length;

  const completedAppointments = monthAppointments.filter(
    (appointment) => appointment.status === "Completed"
  ).length;

  const handleMonthChange = (direction) => {
    setCurrentDate((previous) => {
      return new Date(
        previous.getFullYear(),
        previous.getMonth() + direction,
        1
      );
    });
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);

    // If the selected date belongs to another month,
    // update the calendar month too.
    if (
      date.getMonth() !== currentDate.getMonth() ||
      date.getFullYear() !== currentDate.getFullYear()
    ) {
      setCurrentDate(
        new Date(date.getFullYear(), date.getMonth(), 1)
      );
    }
  };

  const handleOpenCreateModal = () => {
    setEditingAppointment(null);
    setShowModal(true);
  };

  const handleEditAppointment = (appointment) => {
    setEditingAppointment(appointment);
    setShowModal(true);
  };

  const handleSaveAppointment = (formData) => {
    if (editingAppointment) {
      setAppointments((previous) =>
        previous.map((appointment) =>
          appointment.id === editingAppointment.id
            ? {
                ...appointment,
                ...formData
              }
            : appointment
        )
      );

      setNotice("Appointment updated successfully.");
    } else {
      const newAppointment = {
        id: `APT-${Date.now()}`,
        ...formData
      };

      setAppointments((previous) => [
        ...previous,
        newAppointment
      ]);

      setNotice("Appointment created successfully.");
    }

    const appointmentDate = new Date(
      `${formData.date}T00:00:00`
    );

    setSelectedDate(appointmentDate);

    setCurrentDate(
      new Date(
        appointmentDate.getFullYear(),
        appointmentDate.getMonth(),
        1
      )
    );

    setShowModal(false);
    setEditingAppointment(null);
    setStatusFilter("All");
  };

  const handleStatusChange = (id, status) => {
    setAppointments((previous) =>
      previous.map((appointment) =>
        appointment.id === id
          ? {
              ...appointment,
              status
            }
          : appointment
      )
    );

    setNotice(`Appointment marked as ${status.toLowerCase()}.`);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingAppointment(null);
  };

  const handleToday = () => {
    const now = new Date();

    setSelectedDate(now);

    setCurrentDate(
      new Date(now.getFullYear(), now.getMonth(), 1)
    );

    setStatusFilter("All");
  };

  return (
    <div className="schedule-page">

      {/* Page header */}

      <PageHeader
        eyebrow="PRACTICE SCHEDULE"
        title="Your schedule"
        description="Plan sessions, manage appointments, and keep your practice running smoothly."
        actionLabel="New appointment"
        actionIcon={Plus}
        onAction={handleOpenCreateModal}
      />

      {notice && (
        <div className="schedule-notice" role="status">
          <span>{notice}</span>

          <button
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
          >
            <XCircle size={16} />
          </button>
        </div>
      )}

      {/* Statistics */}

      <section className="schedule-statistics">

        <StatCard
          title="Monthly appointments"
          value={totalAppointments}
          description="Scheduled this month"
          icon={CalendarDays}
          accent="green"
        />

        <StatCard
          title="Upcoming sessions"
          value={scheduledAppointments}
          description="Awaiting completion"
          icon={Clock}
          accent="blue"
        />

        <StatCard
          title="Completed sessions"
          value={completedAppointments}
          description="Successfully completed"
          icon={CheckCircle2}
          accent="peach"
        />

      </section>

      {/* Schedule workspace */}

      <section className="schedule-workspace">

        {/* Calendar */}

        <div className="schedule-calendar-section">

          <div className="schedule-section-toolbar">
            <div>
              <span className="section-label">
                PLAN YOUR WEEK
              </span>

              <h2>Appointment calendar</h2>
            </div>

            <button
              className="schedule-today-button"
              onClick={handleToday}
            >
              Today
            </button>
          </div>

          <CalendarView
            currentDate={currentDate}
            selectedDate={selectedDate}
            appointments={appointments}
            onDateSelect={handleDateSelect}
            onMonthChange={handleMonthChange}
          />

        </div>

        {/* Daily appointments */}

        <aside className="schedule-appointments-panel">

          <div className="daily-appointments-heading">
            <div>
              <span className="section-label">
                DAILY OVERVIEW
              </span>

              <h2>Appointments</h2>

              <p>{formatDisplayDate(selectedDateKey)}</p>
            </div>

            <div className="daily-count">
              {selectedDateAppointments.length}
            </div>
          </div>

          {/* Status filter */}

          <div className="appointment-status-filter">

            {["All", "Scheduled", "Completed", "Cancelled"].map(
              (status) => (
                <button
                  key={status}
                  className={
                    statusFilter === status
                      ? "active"
                      : ""
                  }
                  onClick={() => setStatusFilter(status)}
                >
                  {status}
                </button>
              )
            )}

          </div>

          {/* Appointment list */}

          <div className="daily-appointment-list">

            {selectedDateAppointments.length === 0 ? (
              <div className="schedule-empty-state">

                <div>
                  <CalendarCheck size={25} />
                </div>

                <h3>No appointments</h3>

                <p>
                  There are no appointments matching this date and filter.
                </p>

                <button
                  onClick={handleOpenCreateModal}
                >
                  Schedule a session
                </button>

              </div>
            ) : (
              selectedDateAppointments.map((appointment) => (
                <article
                  className="schedule-appointment-card"
                  key={appointment.id}
                >

                  <div className="appointment-card-top">

                    <div className="appointment-time">
                      <Clock size={14} />

                      {formatTime(appointment.time)}
                    </div>

                    <span
                      className={`appointment-status status-${appointment.status.toLowerCase()}`}
                    >
                      {appointment.status}
                    </span>

                  </div>

                  <h3>{appointment.clientName}</h3>

                  <p className="appointment-type">
                    {appointment.type}
                  </p>

                  <div className="appointment-card-information">

                    <span>
                      {appointment.mode === "Online" ? (
                        <Video size={14} />
                      ) : (
                        <MapPin size={14} />
                      )}

                      {appointment.mode}
                    </span>

                    <span>
                      <Clock size={14} />

                      {appointment.duration} min
                    </span>

                  </div>

                  <div className="appointment-card-footer">

                    <button
                      className="appointment-edit-button"
                      onClick={() =>
                        handleEditAppointment(appointment)
                      }
                    >
                      <Pencil size={14} />
                      Edit
                    </button>

                    {appointment.status === "Scheduled" && (
                      <button
                        className="appointment-complete-button"
                        onClick={() =>
                          handleStatusChange(
                            appointment.id,
                            "Completed"
                          )
                        }
                      >
                        <CheckCircle2 size={14} />
                        Complete
                      </button>
                    )}

                    {appointment.status === "Scheduled" && (
                      <button
                        className="appointment-cancel-icon"
                        onClick={() =>
                          handleStatusChange(
                            appointment.id,
                            "Cancelled"
                          )
                        }
                        aria-label="Cancel appointment"
                        title="Cancel appointment"
                      >
                        <XCircle size={16} />
                      </button>
                    )}

                  </div>

                </article>
              ))
            )}

          </div>

          <button
            className="schedule-add-another"
            onClick={handleOpenCreateModal}
          >
            <Plus size={16} />
            Add another appointment
          </button>

        </aside>

      </section>

      {/* Additional information */}

      <section className="schedule-information">

        <div className="schedule-information-icon">
          <Users size={20} />
        </div>

        <div>
          <h3>Keep your practice organized</h3>

          <p>
            Keep appointments up to date and ensure clients
            have a clear and consistent scheduling experience.
          </p>
        </div>

      </section>

      {/* Appointment modal */}

      <AppointmentModal
        isOpen={showModal}
        onClose={handleCloseModal}
        onSave={handleSaveAppointment}
        appointment={editingAppointment}
        clients={demoClients}
      />

    </div>
  );
}

export default Schedule;