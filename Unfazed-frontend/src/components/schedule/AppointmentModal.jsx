import { useEffect, useState } from "react";

import {
  X,
  CalendarDays,
  Clock,
  UserRound,
  Video,
  MapPin
} from "lucide-react";

const initialForm = {
  clientName: "",
  date: "",
  time: "10:00",
  duration: "60",
  type: "Individual Therapy",
  mode: "Online",
  status: "Scheduled",
  notes: ""
};

function AppointmentModal({
  isOpen,
  onClose,
  onSave,
  appointment,
  clients = []
}) {
  const [formData, setFormData] = useState(initialForm);

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;

    if (appointment) {
      setFormData({
        clientName: appointment.clientName || "",
        date: appointment.date || "",
        time: appointment.time || "10:00",
        duration: String(appointment.duration || 60),
        type: appointment.type || "Individual Therapy",
        mode: appointment.mode || "Online",
        status: appointment.status || "Scheduled",
        notes: appointment.notes || ""
      });
    } else {
      setFormData(initialForm);
    }

    setErrors({});
  }, [appointment, isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ""
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.clientName.trim()) {
      newErrors.clientName = "Select a client.";
    }

    if (!formData.date) {
      newErrors.date = "Appointment date is required.";
    }

    if (!formData.time) {
      newErrors.time = "Appointment time is required.";
    }

    if (!formData.duration || Number(formData.duration) <= 0) {
      newErrors.duration = "Enter a valid duration.";
    }

    // Avoid accidentally scheduling an appointment in the past.
    if (formData.date && formData.time) {
      const appointmentDateTime = new Date(
        `${formData.date}T${formData.time}`
      );

      if (
        appointmentDateTime < new Date() &&
        !appointment
      ) {
        newErrors.date = "Choose a future appointment time.";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSave({
      ...formData,
      duration: Number(formData.duration)
    });
  };

  return (
    <div
      className="appointment-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="appointment-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="appointment-modal-title"
      >

        <div className="appointment-modal-header">
          <div>
            <span className="section-label">
              APPOINTMENT MANAGEMENT
            </span>

            <h2 id="appointment-modal-title">
              {appointment
                ? "Edit appointment"
                : "Schedule a session"}
            </h2>

            <p>
              Add the details of your therapy session.
            </p>
          </div>

          <button
            className="appointment-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={19} />
          </button>
        </div>

        <form
          className="appointment-form"
          onSubmit={handleSubmit}
          noValidate
        >

          {/* Client */}

          <div className="appointment-field">
            <label htmlFor="appointment-client">
              Client <span>*</span>
            </label>

            <div className="appointment-input-icon">
              <UserRound size={16} />

              <select
                id="appointment-client"
                name="clientName"
                value={formData.clientName}
                onChange={handleChange}
              >
                <option value="">
                  Select a client
                </option>

                {clients.map((client) => (
                  <option
                    key={client.id}
                    value={client.name}
                  >
                    {client.name}
                  </option>
                ))}
              </select>
            </div>

            {errors.clientName && (
              <small className="appointment-error">
                {errors.clientName}
              </small>
            )}
          </div>

          {/* Date and time */}

          <div className="appointment-form-row">

            <div className="appointment-field">
              <label htmlFor="appointment-date">
                Date <span>*</span>
              </label>

              <div className="appointment-input-icon">
                <CalendarDays size={16} />

                <input
                  id="appointment-date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>

              {errors.date && (
                <small className="appointment-error">
                  {errors.date}
                </small>
              )}
            </div>

            <div className="appointment-field">
              <label htmlFor="appointment-time">
                Start time <span>*</span>
              </label>

              <div className="appointment-input-icon">
                <Clock size={16} />

                <input
                  id="appointment-time"
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                />
              </div>

              {errors.time && (
                <small className="appointment-error">
                  {errors.time}
                </small>
              )}
            </div>

          </div>

          {/* Duration */}

          <div className="appointment-field">
            <label htmlFor="appointment-duration">
              Session duration
            </label>

            <select
              id="appointment-duration"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
            >
              <option value="30">30 minutes</option>
              <option value="45">45 minutes</option>
              <option value="60">60 minutes</option>
              <option value="90">90 minutes</option>
              <option value="120">120 minutes</option>
            </select>

            {errors.duration && (
              <small className="appointment-error">
                {errors.duration}
              </small>
            )}
          </div>

          {/* Session type */}

          <div className="appointment-field">
            <label htmlFor="appointment-type">
              Session type
            </label>

            <select
              id="appointment-type"
              name="type"
              value={formData.type}
              onChange={handleChange}
            >
              <option value="Individual Therapy">
                Individual Therapy
              </option>

              <option value="Couples Therapy">
                Couples Therapy
              </option>

              <option value="Initial Consultation">
                Initial Consultation
              </option>

              <option value="Follow-up Session">
                Follow-up Session
              </option>

              <option value="Group Therapy">
                Group Therapy
              </option>
            </select>
          </div>

          {/* Meeting mode */}

          <div className="appointment-field">
            <label>Meeting mode</label>

            <div className="appointment-mode-options">

              <button
                type="button"
                className={
                  formData.mode === "Online"
                    ? "mode-option active"
                    : "mode-option"
                }
                onClick={() =>
                  setFormData((previous) => ({
                    ...previous,
                    mode: "Online"
                  }))
                }
              >
                <Video size={16} />
                Online
              </button>

              <button
                type="button"
                className={
                  formData.mode === "In-person"
                    ? "mode-option active"
                    : "mode-option"
                }
                onClick={() =>
                  setFormData((previous) => ({
                    ...previous,
                    mode: "In-person"
                  }))
                }
              >
                <MapPin size={16} />
                In-person
              </button>

            </div>
          </div>

          {/* Status */}

          <div className="appointment-field">
            <label htmlFor="appointment-status">
              Appointment status
            </label>

            <select
              id="appointment-status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Scheduled">Scheduled</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* Notes */}

          <div className="appointment-field">
            <label htmlFor="appointment-notes">
              Session notes
            </label>

            <textarea
              id="appointment-notes"
              name="notes"
              rows="3"
              placeholder="Add non-clinical scheduling notes..."
              value={formData.notes}
              onChange={handleChange}
            />
          </div>

          <div className="appointment-form-actions">

            <button
              type="button"
              className="appointment-cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-btn"
            >
              {appointment
                ? "Save changes"
                : "Create appointment"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default AppointmentModal;