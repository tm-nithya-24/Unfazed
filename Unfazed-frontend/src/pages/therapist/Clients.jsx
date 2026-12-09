import { useMemo, useState } from "react";

import {
  Users,
  UserCheck,
  UserPlus,
  Search,
  LayoutGrid,
  List,
  Plus,
  X,
  Mail,
  Phone,
  CalendarDays,
  ArrowUpRight,
  Filter
} from "lucide-react";

import PageHeader from "../../components/dashboard/PageHeader";
import StatCard from "../../components/dashboard/StatCard";

import ClientCard from "../../components/clients/ClientCard";
import ClientTable from "../../components/clients/ClientTable";

import clientService from "../../api/clientService";

// Demo records for frontend development.
// Replace these with clientService.getAllClients() when the backend is ready.

const initialClients = [
  {
    id: "1",
    clientId: "CL-1001",
    name: "Ananya Sharma",
    email: "ananya@example.com",
    phone: "+91 98765 43210",
    lastSession: "22 Nov 2026",
    sessions: 12,
    status: "Active",
    notes: "Regular individual therapy sessions."
  },
  {
    id: "2",
    clientId: "CL-1002",
    name: "Rahul Mehta",
    email: "rahul@example.com",
    phone: "+91 98765 12345",
    lastSession: "21 Nov 2026",
    sessions: 8,
    status: "Active",
    notes: "Follow-up appointments."
  },
  {
    id: "3",
    clientId: "CL-1003",
    name: "Priya Nair",
    email: "priya@example.com",
    phone: "+91 98765 67890",
    lastSession: "19 Nov 2026",
    sessions: 5,
    status: "Active",
    notes: "Initial consultation completed."
  },
  {
    id: "4",
    clientId: "CL-1004",
    name: "Arjun Kumar",
    email: "arjun@example.com",
    phone: "+91 98765 98765",
    lastSession: "10 Oct 2026",
    sessions: 15,
    status: "Inactive",
    notes: "Previous therapy sessions."
  },
  {
    id: "5",
    clientId: "CL-1005",
    name: "Meera Reddy",
    email: "meera@example.com",
    phone: "+91 98765 11111",
    lastSession: "20 Nov 2026",
    sessions: 3,
    status: "Active",
    notes: "Recently registered client."
  },
  {
    id: "6",
    clientId: "CL-1006",
    name: "Karan Shah",
    email: "karan@example.com",
    phone: "+91 98765 22222",
    lastSession: "—",
    sessions: 0,
    status: "Pending",
    notes: "Awaiting first appointment."
  }
];

const emptyForm = {
  name: "",
  email: "",
  phone: ""
};

function Clients() {
  const [clients, setClients] = useState(initialClients);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [viewMode, setViewMode] = useState("table");

  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);

  const [formData, setFormData] = useState(emptyForm);
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const [notice, setNotice] = useState("");

  const totalClients = clients.length;

  const activeClients = clients.filter(
    (client) => client.status === "Active"
  ).length;

  const pendingClients = clients.filter(
    (client) => client.status === "Pending"
  ).length;

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        client.name.toLowerCase().includes(search) ||
        client.email.toLowerCase().includes(search) ||
        client.phone.includes(search) ||
        client.clientId.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        client.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [clients, searchTerm, statusFilter]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setFormErrors((previous) => ({
      ...previous,
      [name]: ""
    }));
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = "Client name is required.";
    }

    if (!formData.email.trim()) {
      errors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      errors.email = "Enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required.";
    } else if (!/^[+]?[\d\s()-]{8,20}$/.test(formData.phone)) {
      errors.phone = "Enter a valid phone number.";
    }

    const emailExists = clients.some(
      (client) =>
        client.email.toLowerCase() ===
        formData.email.trim().toLowerCase()
    );

    if (emailExists) {
      errors.email = "A client with this email already exists.";
    }

    setFormErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleAddClient = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    setNotice("");

    const newClient = {
      id: crypto.randomUUID(),
      clientId: `CL-${1000 + clients.length + 1}`,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      lastSession: "Not scheduled",
      sessions: 0,
      status: "Pending",
      notes: ""
    };

    try {
      /*
       * Frontend demo mode:
       * Add the client locally until the backend is available.
       *
       * When the backend is ready, replace this section with:
       *
       * const response = await clientService.createClient({
       *   name: formData.name.trim(),
       *   email: formData.email.trim(),
       *   phone: formData.phone.trim()
       * });
       *
       * const savedClient = response.client || response;
       */

      setClients((previous) => [
        newClient,
        ...previous
      ]);

      setFormData(emptyForm);
      setFormErrors({});
      setShowAddModal(false);
      setStatusFilter("All");
      setSearchTerm("");

      setNotice("Client added successfully.");
    } catch (error) {
      setNotice(
        error.response?.data?.message ||
        "Unable to add client. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseModal = () => {
    setShowAddModal(false);
    setFormData(emptyForm);
    setFormErrors({});
  };

  return (
    <div className="clients-page">

      {/* Page heading */}

      <PageHeader
        eyebrow="CLIENT RELATIONSHIPS"
        title="Your clients"
        description="Manage client profiles, keep track of relationships, and stay organized."
        actionLabel="Add new client"
        actionIcon={Plus}
        onAction={() => setShowAddModal(true)}
      />

      {notice && (
        <div className="clients-notice" role="status">
          <span>{notice}</span>

          <button
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Statistics */}

      <section className="clients-statistics">
        <StatCard
          title="Total clients"
          value={totalClients}
          description="Across your practice"
          icon={Users}
          accent="green"
        />

        <StatCard
          title="Active clients"
          value={activeClients}
          description="Currently in care"
          icon={UserCheck}
          accent="blue"
        />

        <StatCard
          title="Pending clients"
          value={pendingClients}
          description="Awaiting first session"
          icon={UserPlus}
          accent="peach"
        />
      </section>

      {/* Client management panel */}

      <section className="clients-management-panel">

        <div className="clients-panel-heading">
          <div>
            <span className="section-label">
              CLIENT DIRECTORY
            </span>

            <h2>All clients</h2>

            <p>
              Browse and manage your client records.
            </p>
          </div>

          <span className="clients-result-count">
            {filteredClients.length} records
          </span>
        </div>

        {/* Search and filters */}

        <div className="clients-toolbar">

          <div className="clients-search">
            <Search size={17} />

            <input
              type="search"
              placeholder="Search by name, email or phone..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
              aria-label="Search clients"
            />
          </div>

          <div className="clients-toolbar-actions">

            <div className="clients-filter">
              <Filter size={15} />

              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value)
                }
                aria-label="Filter clients by status"
              >
                <option value="All">All statuses</option>
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="clients-view-toggle">
              <button
                className={viewMode === "table" ? "selected" : ""}
                onClick={() => setViewMode("table")}
                aria-label="Table view"
                title="Table view"
              >
                <List size={17} />
              </button>

              <button
                className={viewMode === "grid" ? "selected" : ""}
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                title="Grid view"
              >
                <LayoutGrid size={17} />
              </button>
            </div>

          </div>
        </div>

        {/* Client records */}

        {filteredClients.length === 0 ? (
          <div className="clients-empty-state">
            <div className="empty-state-icon">
              <Users size={25} />
            </div>

            <h3>No clients found</h3>

            <p>
              Try changing your search or status filter.
            </p>

            <button
              className="secondary-btn"
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("All");
              }}
            >
              Clear filters
            </button>
          </div>
        ) : viewMode === "table" ? (
          <ClientTable
            clients={filteredClients}
            onView={setSelectedClient}
          />
        ) : (
          <div className="clients-grid">
            {filteredClients.map((client) => (
              <ClientCard
                key={client.id}
                client={client}
                onView={setSelectedClient}
              />
            ))}
          </div>
        )}

      </section>

      {/* Add client modal */}

      {showAddModal && (
        <div
          className="client-modal-backdrop"
          onClick={handleCloseModal}
        >
          <div
            className="client-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-client-title"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="client-modal-heading">
              <div>
                <span className="section-label">
                  CLIENT MANAGEMENT
                </span>

                <h2 id="add-client-title">
                  Add a new client
                </h2>

                <p>
                  Enter the basic information to create a client profile.
                </p>
              </div>

              <button
                className="modal-icon-button"
                onClick={handleCloseModal}
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <form
              className="client-form"
              onSubmit={handleAddClient}
              noValidate
            >
              <div className="form-field">
                <label htmlFor="client-name">
                  Full name <span>*</span>
                </label>

                <input
                  id="client-name"
                  name="name"
                  type="text"
                  placeholder="Enter client's full name"
                  value={formData.name}
                  onChange={handleInputChange}
                />

                {formErrors.name && (
                  <small className="field-error">
                    {formErrors.name}
                  </small>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="client-email">
                  Email address <span>*</span>
                </label>

                <div className="form-input-icon">
                  <Mail size={16} />

                  <input
                    id="client-email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>

                {formErrors.email && (
                  <small className="field-error">
                    {formErrors.email}
                  </small>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="client-phone">
                  Phone number <span>*</span>
                </label>

                <div className="form-input-icon">
                  <Phone size={16} />

                  <input
                    id="client-phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>

                {formErrors.phone && (
                  <small className="field-error">
                    {formErrors.phone}
                  </small>
                )}
              </div>

              <div className="client-form-note">
                <CalendarDays size={16} />

                <p>
                  The client will be added with a pending status.
                  You can manage their appointments later.
                </p>
              </div>

              <div className="client-form-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={handleCloseModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-btn"
                  disabled={submitting}
                >
                  {submitting ? "Adding..." : "Create client"}
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* Client profile modal */}

      {selectedClient && (
        <div
          className="client-modal-backdrop"
          onClick={() => setSelectedClient(null)}
        >
          <div
            className="client-modal client-profile-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="client-profile-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="client-modal-heading">
              <div>
                <span className="section-label">
                  CLIENT PROFILE
                </span>

                <h2 id="client-profile-title">
                  {selectedClient.name}
                </h2>

                <p>{selectedClient.clientId}</p>
              </div>

              <button
                className="modal-icon-button"
                onClick={() => setSelectedClient(null)}
                aria-label="Close profile"
              >
                <X size={19} />
              </button>
            </div>

            <div className="profile-status-row">
              <span className="profile-detail-label">
                Current status
              </span>

              <span
                className={`client-status status-${selectedClient.status.toLowerCase()}`}
              >
                {selectedClient.status}
              </span>
            </div>

            <div className="profile-information">

              <div className="profile-information-item">
                <Mail size={17} />

                <div>
                  <span>Email address</span>
                  <strong>{selectedClient.email}</strong>
                </div>
              </div>

              <div className="profile-information-item">
                <Phone size={17} />

                <div>
                  <span>Phone number</span>
                  <strong>{selectedClient.phone}</strong>
                </div>
              </div>

              <div className="profile-information-item">
                <CalendarDays size={17} />

                <div>
                  <span>Last session</span>
                  <strong>{selectedClient.lastSession}</strong>
                </div>
              </div>

              <div className="profile-information-item">
                <Users size={17} />

                <div>
                  <span>Total sessions</span>
                  <strong>{selectedClient.sessions}</strong>
                </div>
              </div>

            </div>

            <div className="profile-notes">
              <span>Internal overview</span>

              <p>
                {selectedClient.notes ||
                  "No overview has been added yet."}
              </p>
            </div>

            <button
              className="primary-btn profile-close-button"
              onClick={() => setSelectedClient(null)}
            >
              Close profile
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Clients;