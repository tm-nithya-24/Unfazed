import {
  Clock3,
  Video,
  MapPin,
  MoreHorizontal
} from "lucide-react";

function AppointmentCard({ appointment, onMoreClick }) {
  const {
    client,
    type,
    time,
    duration,
    mode,
    status,
    initials
  } = appointment;

  return (
    <article className="appointment-card">
      <div className="appointment-time">
        <span>{time}</span>
        <span>{duration || "50 min"}</span>
      </div>

      <div className="appointment-timeline">
        <span className="timeline-dot"></span>
        <span className="timeline-line"></span>
      </div>

      <div className="appointment-main">
        <div className="appointment-client">
          <div className="client-avatar">
            {initials}
          </div>

          <div className="appointment-client-info">
            <h3>{client}</h3>
            <p>{type}</p>
          </div>
        </div>

        <div className="appointment-meta">
          <span className="appointment-mode">
            {mode === "Online" ? (
              <Video size={14} />
            ) : (
              <MapPin size={14} />
            )}

            {mode}
          </span>

          <span
            className={`appointment-status ${status.toLowerCase()}`}
          >
            <span className="status-dot"></span>
            {status}
          </span>
        </div>
      </div>

      <button
        className="appointment-more"
        onClick={() => onMoreClick?.(appointment)}
        aria-label={`More options for ${client}`}
        type="button"
      >
        <MoreHorizontal size={19} />
      </button>
    </article>
  );
}

export default AppointmentCard;