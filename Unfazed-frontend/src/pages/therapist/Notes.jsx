import { useMemo, useState } from "react";

import {
  FileText,
  Search,
  Plus,
  Clock,
  CheckCircle2,
  FileEdit,
  CalendarDays,
  UserRound,
  X,
  ArrowUpRight,
  Lock,
  Eye,
  Pencil,
  ClipboardList,
  Activity,
  Heart,
  BookOpen,
  ChevronDown
} from "lucide-react";

import PageHeader from "../../components/dashboard/PageHeader";
import StatCard from "../../components/dashboard/StatCard";

/*
  IMPORTANT:
  These are fictional demonstration records.

  Do not enter real patient information into this
  frontend-only implementation.

  Production clinical records must be stored through
  a secure backend with authentication, authorization,
  encryption, auditing, and appropriate privacy controls.
*/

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
  }
];

const initialNotes = [
  {
    id: "NOTE-1001",
    clientId: "1",
    clientName: "Ananya Sharma",
    title: "Individual Therapy Session",
    category: "Session Note",
    date: "2026-11-22",
    duration: 60,
    status: "Finalized",
    summary: "Demonstration session summary.",
    observations: "Example observation content for the demonstration.",
    interventions: "Example intervention content.",
    plan: "Continue the planned follow-up schedule.",
    createdAt: "2026-11-22T10:00:00"
  },
  {
    id: "NOTE-1002",
    clientId: "2",
    clientName: "Rahul Mehta",
    title: "Follow-up Documentation",
    category: "Progress Note",
    date: "2026-11-21",
    duration: 45,
    status: "Draft",
    summary: "Draft documentation for demonstration purposes.",
    observations: "",
    interventions: "",
    plan: "",
    createdAt: "2026-11-21T12:00:00"
  },
  {
    id: "NOTE-1003",
    clientId: "3",
    clientName: "Priya Nair",
    title: "Initial Consultation",
    category: "Initial Assessment",
    date: "2026-11-19",
    duration: 60,
    status: "Finalized",
    summary: "Example initial consultation documentation.",
    observations: "Demonstration observation.",
    interventions: "Initial assessment discussion.",
    plan: "Schedule a follow-up session.",
    createdAt: "2026-11-19T15:00:00"
  },
  {
    id: "NOTE-1004",
    clientId: "4",
    clientName: "Arjun Kumar",
    title: "Treatment Plan Review",
    category: "Treatment Plan",
    date: "2026-11-18",
    duration: 60,
    status: "Draft",
    summary: "Example treatment plan draft.",
    observations: "",
    interventions: "",
    plan: "",
    createdAt: "2026-11-18T11:00:00"
  }
];

const emptyForm = {
  clientId: "",
  title: "",
  category: "Session Note",
  date: new Date().toLocaleDateString("en-CA"),
  duration: "60",
  summary: "",
  observations: "",
  interventions: "",
  plan: ""
};

const categories = [
  "Session Note",
  "Progress Note",
  "Initial Assessment",
  "Treatment Plan",
  "Discharge Summary"
];

function formatDate(dateString) {
  if (!dateString) return "Not available";

  return new Date(
    `${dateString}T00:00:00`
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function Notes() {
  const [notes, setNotes] = useState(initialNotes);

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [categoryFilter, setCategoryFilter] = useState("All");

  const [showEditor, setShowEditor] = useState(false);

  const [selectedNote, setSelectedNote] = useState(null);

  const [formData, setFormData] = useState(emptyForm);

  const [formErrors, setFormErrors] = useState({});

  const [notice, setNotice] = useState("");

  const [editorMode, setEditorMode] = useState("create");

  const [showFinalizeConfirmation, setShowFinalizeConfirmation] =
    useState(false);

  // Statistics

  const totalNotes = notes.length;

  const draftNotes = notes.filter(
    (note) => note.status === "Draft"
  ).length;

  const finalizedNotes = notes.filter(
    (note) => note.status === "Finalized"
  ).length;

  // Search and filters

  const filteredNotes = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return notes
      .filter((note) => {
        const matchesSearch =
          note.clientName.toLowerCase().includes(search) ||
          note.title.toLowerCase().includes(search) ||
          note.category.toLowerCase().includes(search);

        const matchesStatus =
          statusFilter === "All" ||
          note.status === statusFilter;

        const matchesCategory =
          categoryFilter === "All" ||
          note.category === categoryFilter;

        return (
          matchesSearch &&
          matchesStatus &&
          matchesCategory
        );
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [notes, searchTerm, statusFilter, categoryFilter]);

  // Open new note editor

  const handleCreateNote = () => {
    setEditorMode("create");
    setSelectedNote(null);
    setFormData(emptyForm);
    setFormErrors({});
    setShowEditor(true);
  };

  // Open existing draft for editing

  const handleEditNote = (note) => {
    if (note.status === "Finalized") {
      return;
    }

    setEditorMode("edit");
    setSelectedNote(note);

    setFormData({
      clientId: note.clientId,
      title: note.title,
      category: note.category,
      date: note.date,
      duration: String(note.duration),
      summary: note.summary,
      observations: note.observations,
      interventions: note.interventions,
      plan: note.plan
    });

    setFormErrors({});
    setShowEditor(true);
  };

  // Update form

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

  // Validation

  const validateForm = () => {
    const errors = {};

    if (!formData.clientId) {
      errors.clientId = "Please select a client.";
    }

    if (!formData.title.trim()) {
      errors.title = "Note title is required.";
    }

    if (!formData.date) {
      errors.date = "Session date is required.";
    }

    if (!formData.summary.trim()) {
      errors.summary = "Session summary is required.";
    }

    if (
      !formData.duration ||
      Number(formData.duration) <= 0
    ) {
      errors.duration = "Enter a valid duration.";
    }

    setFormErrors(errors);

    return Object.keys(errors).length === 0;
  };

  // Save note

  const saveNote = (status) => {
    if (!validateForm()) {
      return;
    }

    const client = demoClients.find(
      (item) => item.id === formData.clientId
    );

    const noteData = {
      ...formData,
      clientName: client.name,
      duration: Number(formData.duration),
      status
    };

    if (editorMode === "edit" && selectedNote) {
      setNotes((previous) =>
        previous.map((note) =>
          note.id === selectedNote.id
            ? {
                ...note,
                ...noteData
              }
            : note
        )
      );

      setNotice(
        status === "Finalized"
          ? "Clinical note finalized successfully."
          : "Draft updated successfully."
      );
    } else {
      const newNote = {
        id: `NOTE-${Date.now()}`,
        ...noteData,
        createdAt: new Date().toISOString()
      };

      setNotes((previous) => [
        newNote,
        ...previous
      ]);

      setNotice(
        status === "Finalized"
          ? "Clinical note created and finalized."
          : "Clinical note saved as draft."
      );
    }

    setShowEditor(false);
    setShowFinalizeConfirmation(false);
    setSelectedNote(null);
    setFormData(emptyForm);
    setFormErrors({});
  };

  // Finalize confirmation

  const handleFinalize = () => {
    if (!validateForm()) {
      return;
    }

    setShowFinalizeConfirmation(true);
  };

  const confirmFinalize = () => {
    saveNote("Finalized");
  };

  // View note

  const handleViewNote = (note) => {
    setSelectedNote(note);
  };

  // Close editor

  const handleCloseEditor = () => {
    setShowEditor(false);
    setShowFinalizeConfirmation(false);
    setSelectedNote(null);
    setFormData(emptyForm);
    setFormErrors({});
  };

  return (
    <div className="notes-page">

      {/* Page Header */}

      <PageHeader
        eyebrow="CLINICAL DOCUMENTATION"
        title="Clinical notes"
        description="Maintain structured session documentation and keep your practice records organized."
        actionLabel="Create new note"
        actionIcon={Plus}
        onAction={handleCreateNote}
      />

      {/* Notification */}

      {notice && (
        <div className="notes-notice" role="status">
          <span>{notice}</span>

          <button
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Privacy Notice */}

      <div className="notes-privacy-banner">
        <div className="notes-privacy-icon">
          <Lock size={19} />
        </div>

        <div>
          <h3>Confidential documentation</h3>

          <p>
            Clinical documentation contains sensitive information.
            Use secure, authorized systems when working with real
            client records.
          </p>
        </div>
      </div>

      {/* Statistics */}

      <section className="notes-statistics">

        <StatCard
          title="Total notes"
          value={totalNotes}
          description="All documentation records"
          icon={FileText}
          accent="green"
        />

        <StatCard
          title="Draft notes"
          value={draftNotes}
          description="Awaiting completion"
          icon={FileEdit}
          accent="peach"
        />

        <StatCard
          title="Finalized notes"
          value={finalizedNotes}
          description="Completed documentation"
          icon={CheckCircle2}
          accent="blue"
        />

      </section>

      {/* Main Notes Workspace */}

      <section className="notes-workspace">

        <div className="notes-workspace-header">

          <div>
            <span className="section-label">
              DOCUMENTATION LIBRARY
            </span>

            <h2>All clinical notes</h2>

            <p>
              Access and manage your session documentation.
            </p>
          </div>

          <span className="notes-count">
            {filteredNotes.length} records
          </span>

        </div>

        {/* Toolbar */}

        <div className="notes-toolbar">

          <div className="notes-search">
            <Search size={17} />

            <input
              type="search"
              placeholder="Search client or note title..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
              aria-label="Search clinical notes"
            />
          </div>

          <div className="notes-filter-group">

            <div className="notes-filter">
              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value)
                }
                aria-label="Filter by note status"
              >
                <option value="All">All statuses</option>
                <option value="Draft">Draft</option>
                <option value="Finalized">Finalized</option>
              </select>

              <ChevronDown size={14} />
            </div>

            <div className="notes-filter">
              <select
                value={categoryFilter}
                onChange={(event) =>
                  setCategoryFilter(event.target.value)
                }
                aria-label="Filter by note category"
              >
                <option value="All">All categories</option>

                {categories.map((category) => (
                  <option
                    key={category}
                    value={category}
                  >
                    {category}
                  </option>
                ))}
              </select>

              <ChevronDown size={14} />
            </div>

          </div>

        </div>

        {/* Notes List */}

        <div className="notes-list">

          {filteredNotes.length === 0 ? (
            <div className="notes-empty-state">

              <div>
                <FileText size={27} />
              </div>

              <h3>No documentation found</h3>

              <p>
                Try changing your search or filters.
              </p>

              <button
                className="secondary-btn"
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("All");
                  setCategoryFilter("All");
                }}
              >
                Clear filters
              </button>

            </div>
          ) : (
            filteredNotes.map((note) => (
              <article
                className="clinical-note-card"
                key={note.id}
              >

                <div className="clinical-note-icon">
                  <FileText size={20} />
                </div>

                <div className="clinical-note-content">

                  <div className="clinical-note-top">

                    <div>
                      <span className="clinical-note-category">
                        {note.category}
                      </span>

                      <h3>{note.title}</h3>
                    </div>

                    <span
                      className={`note-status status-${note.status.toLowerCase()}`}
                    >
                      {note.status}
                    </span>

                  </div>

                  <div className="clinical-note-client">
                    <div className="note-client-avatar">
                      {getInitials(note.clientName)}
                    </div>

                    <span>{note.clientName}</span>
                  </div>

                  <p className="clinical-note-summary">
                    {note.summary}
                  </p>

                  <div className="clinical-note-meta">

                    <span>
                      <CalendarDays size={13} />
                      {formatDate(note.date)}
                    </span>

                    <span>
                      <Clock size={13} />
                      {note.duration} minutes
                    </span>

                    <span>
                      <FileText size={13} />
                      {note.id}
                    </span>

                  </div>

                </div>

                <div className="clinical-note-actions">

                  <button
                    className="note-action-button"
                    onClick={() => handleViewNote(note)}
                    aria-label={`View ${note.title}`}
                    title="View note"
                  >
                    <Eye size={17} />
                  </button>

                  {note.status === "Draft" && (
                    <button
                      className="note-action-button"
                      onClick={() => handleEditNote(note)}
                      aria-label={`Edit ${note.title}`}
                      title="Edit draft"
                    >
                      <Pencil size={16} />
                    </button>
                  )}

                </div>

              </article>
            ))
          )}

        </div>

      </section>

      {/* New/Edit Note Editor */}

      {showEditor && (
        <div
          className="notes-modal-backdrop"
          onClick={handleCloseEditor}
        >
          <div
            className="notes-editor-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="notes-editor-title"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="notes-modal-header">

              <div>
                <span className="section-label">
                  CLINICAL DOCUMENTATION
                </span>

                <h2 id="notes-editor-title">
                  {editorMode === "edit"
                    ? "Edit draft note"
                    : "Create clinical note"}
                </h2>

                <p>
                  Complete the documentation for your session.
                </p>
              </div>

              <button
                className="notes-modal-close"
                onClick={handleCloseEditor}
                aria-label="Close editor"
              >
                <X size={19} />
              </button>

            </div>

            <form
              className="notes-editor-form"
              onSubmit={(event) => {
                event.preventDefault();
                saveNote("Draft");
              }}
            >

              {/* Client and title */}

              <div className="notes-form-grid">

                <div className="notes-field">
                  <label htmlFor="note-client">
                    Client <span>*</span>
                  </label>

                  <select
                    id="note-client"
                    name="clientId"
                    value={formData.clientId}
                    onChange={handleInputChange}
                  >
                    <option value="">
                      Select client
                    </option>

                    {demoClients.map((client) => (
                      <option
                        key={client.id}
                        value={client.id}
                      >
                        {client.name}
                      </option>
                    ))}
                  </select>

                  {formErrors.clientId && (
                    <small>{formErrors.clientId}</small>
                  )}
                </div>

                <div className="notes-field">
                  <label htmlFor="note-category">
                    Documentation category
                  </label>

                  <select
                    id="note-category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                  >
                    {categories.map((category) => (
                      <option
                        key={category}
                        value={category}
                      >
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              <div className="notes-field">
                <label htmlFor="note-title">
                  Note title <span>*</span>
                </label>

                <input
                  id="note-title"
                  name="title"
                  type="text"
                  placeholder="Enter documentation title"
                  value={formData.title}
                  onChange={handleInputChange}
                />

                {formErrors.title && (
                  <small>{formErrors.title}</small>
                )}
              </div>

              <div className="notes-form-grid">

                <div className="notes-field">
                  <label htmlFor="note-date">
                    Session date <span>*</span>
                  </label>

                  <input
                    id="note-date"
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                  />

                  {formErrors.date && (
                    <small>{formErrors.date}</small>
                  )}
                </div>

                <div className="notes-field">
                  <label htmlFor="note-duration">
                    Session duration
                  </label>

                  <select
                    id="note-duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                  >
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">60 minutes</option>
                    <option value="90">90 minutes</option>
                    <option value="120">120 minutes</option>
                  </select>
                </div>

              </div>

              {/* Documentation sections */}

              <div className="notes-documentation-section">

                <div className="notes-section-heading">
                  <div className="notes-section-icon">
                    <BookOpen size={16} />
                  </div>

                  <div>
                    <h3>Session summary</h3>

                    <p>
                      Record a structured summary of the session.
                    </p>
                  </div>
                </div>

                <div className="notes-field">
                  <label htmlFor="note-summary">
                    Summary <span>*</span>
                  </label>

                  <textarea
                    id="note-summary"
                    name="summary"
                    rows="4"
                    placeholder="Enter the session summary..."
                    value={formData.summary}
                    onChange={handleInputChange}
                  />

                  {formErrors.summary && (
                    <small>{formErrors.summary}</small>
                  )}
                </div>

              </div>

              <div className="notes-documentation-section">

                <div className="notes-section-heading">
                  <div className="notes-section-icon">
                    <Activity size={16} />
                  </div>

                  <div>
                    <h3>Observations</h3>

                    <p>
                      Document relevant professional observations.
                    </p>
                  </div>
                </div>

                <div className="notes-field">
                  <textarea
                    name="observations"
                    rows="3"
                    placeholder="Enter observations..."
                    value={formData.observations}
                    onChange={handleInputChange}
                    aria-label="Observations"
                  />
                </div>

              </div>

              <div className="notes-documentation-section">

                <div className="notes-section-heading">
                  <div className="notes-section-icon">
                    <Heart size={16} />
                  </div>

                  <div>
                    <h3>Interventions</h3>

                    <p>
                      Record interventions or techniques used.
                    </p>
                  </div>
                </div>

                <div className="notes-field">
                  <textarea
                    name="interventions"
                    rows="3"
                    placeholder="Enter interventions..."
                    value={formData.interventions}
                    onChange={handleInputChange}
                    aria-label="Interventions"
                  />
                </div>

              </div>

              <div className="notes-documentation-section">

                <div className="notes-section-heading">
                  <div className="notes-section-icon">
                    <ClipboardList size={16} />
                  </div>

                  <div>
                    <h3>Follow-up plan</h3>

                    <p>
                      Document next steps and follow-up planning.
                    </p>
                  </div>
                </div>

                <div className="notes-field">
                  <textarea
                    name="plan"
                    rows="3"
                    placeholder="Enter follow-up plan..."
                    value={formData.plan}
                    onChange={handleInputChange}
                    aria-label="Follow-up plan"
                  />
                </div>

              </div>

              {/* Footer */}

              <div className="notes-editor-footer">

                <div className="notes-draft-information">
                  <Lock size={14} />

                  <span>
                    Save as draft before finalizing.
                  </span>
                </div>

                <div className="notes-editor-actions">

                  <button
                    type="button"
                    className="notes-cancel-button"
                    onClick={handleCloseEditor}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="notes-save-draft-button"
                  >
                    <FileEdit size={15} />
                    Save draft
                  </button>

                  <button
                    type="button"
                    className="notes-finalize-button"
                    onClick={handleFinalize}
                  >
                    <CheckCircle2 size={15} />
                    Finalize
                  </button>

                </div>

              </div>

            </form>

            {/* Finalize confirmation */}

            {showFinalizeConfirmation && (
              <div className="finalize-confirmation-backdrop">

                <div className="finalize-confirmation">

                  <div className="finalize-confirmation-icon">
                    <Lock size={22} />
                  </div>

                  <h3>Finalize this note?</h3>

                  <p>
                    Once finalized, this demonstration record becomes
                    read-only. In a production system, corrections
                    should be handled through an auditable amendment
                    process rather than silently overwriting the
                    original clinical record.
                  </p>

                  <div className="finalize-confirmation-actions">

                    <button
                      className="notes-cancel-button"
                      onClick={() =>
                        setShowFinalizeConfirmation(false)
                      }
                    >
                      Go back
                    </button>

                    <button
                      className="notes-finalize-button"
                      onClick={confirmFinalize}
                    >
                      Confirm finalization
                    </button>

                  </div>

                </div>

              </div>
            )}

          </div>
        </div>
      )}

      {/* View Note Modal */}

      {selectedNote && !showEditor && (
        <div
          className="notes-modal-backdrop"
          onClick={() => setSelectedNote(null)}
        >
          <div
            className="notes-view-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="note-view-title"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="notes-modal-header">

              <div>
                <span className="section-label">
                  DOCUMENTATION RECORD
                </span>

                <h2 id="note-view-title">
                  {selectedNote.title}
                </h2>

                <p>
                  {selectedNote.id}
                </p>
              </div>

              <button
                className="notes-modal-close"
                onClick={() => setSelectedNote(null)}
                aria-label="Close note"
              >
                <X size={19} />
              </button>

            </div>

            <div className="note-view-information">

              <div>
                <UserRound size={16} />

                <span>{selectedNote.clientName}</span>
              </div>

              <div>
                <CalendarDays size={16} />

                <span>{formatDate(selectedNote.date)}</span>
              </div>

              <div>
                <Clock size={16} />

                <span>{selectedNote.duration} minutes</span>
              </div>

            </div>

            <div className="note-view-status">
              <span
                className={`note-status status-${selectedNote.status.toLowerCase()}`}
              >
                {selectedNote.status}
              </span>

              <span className="clinical-note-category">
                {selectedNote.category}
              </span>
            </div>

            <div className="note-view-content">

              <section>
                <h3>Session summary</h3>

                <p>
                  {selectedNote.summary || "No summary provided."}
                </p>
              </section>

              <section>
                <h3>Observations</h3>

                <p>
                  {selectedNote.observations ||
                    "No observations documented."}
                </p>
              </section>

              <section>
                <h3>Interventions</h3>

                <p>
                  {selectedNote.interventions ||
                    "No interventions documented."}
                </p>
              </section>

              <section>
                <h3>Follow-up plan</h3>

                <p>
                  {selectedNote.plan ||
                    "No follow-up plan documented."}
                </p>
              </section>

            </div>

            <div className="note-view-footer">

              {selectedNote.status === "Draft" && (
                <button
                  className="notes-finalize-button"
                  onClick={() => {
                    handleEditNote(selectedNote);
                  }}
                >
                  <Pencil size={15} />
                  Edit draft
                </button>
              )}

              <button
                className="notes-cancel-button"
                onClick={() => setSelectedNote(null)}
              >
                Close
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Notes;