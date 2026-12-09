import {
  Mail,
  Phone,
  CalendarDays,
  ArrowUpRight
} from "lucide-react";

function ClientCard({ client, onView }) {
  const initials = client.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <article className="client-card">
      <div className="client-card-header">
        <div className="client-card-identity">
          <div className="client-card-avatar">
            {initials}
          </div>

          <div>
            <h3>{client.name}</h3>
            <span className="client-reference">
              {client.clientId}
            </span>
          </div>
        </div>

        <span
          className={`client-status status-${client.status.toLowerCase()}`}
        >
          {client.status}
        </span>
      </div>

      <div className="client-card-details">
        <div>
          <Mail size={15} />
          <span>{client.email}</span>
        </div>

        <div>
          <Phone size={15} />
          <span>{client.phone}</span>
        </div>

        <div>
          <CalendarDays size={15} />
          <span>
            Last session: {client.lastSession || "Not scheduled"}
          </span>
        </div>
      </div>

      <div className="client-card-footer">
        <span className="client-session-count">
          {client.sessions} sessions
        </span>

        <button
          className="client-view-button"
          onClick={() => onView(client)}
        >
          View profile
          <ArrowUpRight size={15} />
        </button>
      </div>
    </article>
  );
}

export default ClientCard;