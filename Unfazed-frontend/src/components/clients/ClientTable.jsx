import {
  Eye,
  Mail,
  MoreHorizontal
} from "lucide-react";

function ClientTable({ clients, onView }) {
  return (
    <div className="client-table-wrapper">
      <table className="client-table">
        <thead>
          <tr>
            <th>CLIENT</th>
            <th>CONTACT</th>
            <th>LAST SESSION</th>
            <th>SESSIONS</th>
            <th>STATUS</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {clients.length === 0 ? (
            <tr>
              <td colSpan="6" className="table-empty">
                No clients found.
              </td>
            </tr>
          ) : (
            clients.map((client) => {
              const initials = client.name
                .split(" ")
                .filter(Boolean)
                .slice(0, 2)
                .map((part) => part[0])
                .join("")
                .toUpperCase();

              return (
                <tr key={client.id}>
                  <td>
                    <div className="table-client">
                      <div className="table-client-avatar">
                        {initials}
                      </div>

                      <div>
                        <strong>{client.name}</strong>
                        <span>{client.clientId}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="table-contact">
                      <span>
                        <Mail size={13} />
                        {client.email}
                      </span>
                    </div>
                  </td>

                  <td>{client.lastSession || "—"}</td>

                  <td>{client.sessions}</td>

                  <td>
                    <span
                      className={`client-status status-${client.status.toLowerCase()}`}
                    >
                      {client.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="table-action-button"
                      onClick={() => onView(client)}
                      aria-label={`View ${client.name}`}
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ClientTable;