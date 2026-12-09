import { useState } from "react";

import {
  UserRound,
  BriefcaseBusiness,
  Building2,
  Clock3,
  Bell,
  ShieldCheck,
  LockKeyhole,
  Save,
  Camera,
  Mail,
  Phone,
  MapPin,
  Globe,
  CalendarDays,
  Eye,
  EyeOff,
  Check,
  ChevronRight,
  AlertCircle,
  Info,
} from "lucide-react";

import PageHeader from "../../components/dashboard/PageHeader";

const initialProfile = {
  firstName: "Dr. Ananya",
  lastName: "Sharma",
  email: "ananya.sharma@example.com",
  phone: "+91 98765 43210",
  designation: "Clinical Psychologist",
  qualification: "M.Sc. Clinical Psychology",
  experience: "8",
  license: "RCI-123456",
  specialization: "Anxiety & Stress Management",
  practiceName: "Mindful Wellness Clinic",
  address: "Indiranagar",
  city: "Bengaluru",
  country: "India",
  website: "www.mindfulwellness.com",
  timezone: "Asia/Kolkata",
  language: "English",
};

const initialAvailability = [
  { day: "Monday", enabled: true, start: "09:00", end: "17:00" },
  { day: "Tuesday", enabled: true, start: "09:00", end: "17:00" },
  { day: "Wednesday", enabled: true, start: "09:00", end: "17:00" },
  { day: "Thursday", enabled: true, start: "09:00", end: "17:00" },
  { day: "Friday", enabled: true, start: "09:00", end: "16:00" },
  { day: "Saturday", enabled: false, start: "09:00", end: "13:00" },
  { day: "Sunday", enabled: false, start: "09:00", end: "13:00" },
];

const initialNotifications = [
  {
    id: "appointments",
    title: "Appointment updates",
    description: "Receive notifications about new and updated appointments.",
    email: true,
    push: true,
  },
  {
    id: "reminders",
    title: "Session reminders",
    description: "Get reminders before your scheduled sessions.",
    email: true,
    push: true,
  },
  {
    id: "payments",
    title: "Payment notifications",
    description: "Stay informed about payments and transactions.",
    email: true,
    push: false,
  },
  {
    id: "clients",
    title: "Client activity",
    description: "Get notified when clients submit forms or send requests.",
    email: false,
    push: true,
  },
  {
    id: "product",
    title: "Product updates",
    description: "Receive important platform updates and announcements.",
    email: false,
    push: false,
  },
];

const settingsNavigation = [
  { id: "profile", label: "Personal Profile", icon: UserRound },
  { id: "professional", label: "Professional Details", icon: BriefcaseBusiness },
  { id: "practice", label: "Practice Information", icon: Building2 },
  { id: "availability", label: "Availability", icon: Clock3 },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: ShieldCheck },
];

function SettingsSection({ id, title, description, children }) {
  return (
    <section className="settings-section" id={id}>
      <div className="settings-section-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>

      <div className="settings-section-content">{children}</div>
    </section>
  );
}

function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  icon: Icon,
  disabled = false,
}) {
  return (
    <div className="settings-field">
      <label>{label}</label>

      <div className={`settings-input-wrapper ${Icon ? "has-icon" : ""}`}>
        {Icon && <Icon size={17} />}

        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
        />
      </div>
    </div>
  );
}

function SettingsSaveButton({ onClick, label = "Save changes" }) {
  return (
    <button className="settings-save-button" onClick={onClick}>
      <Save size={16} />
      {label}
    </button>
  );
}

function Settings() {
  const [profile, setProfile] = useState(initialProfile);

  const [availability, setAvailability] = useState(
    initialAvailability
  );

  const [notifications, setNotifications] = useState(
    initialNotifications
  );

  const [activeSection, setActiveSection] = useState("profile");

  const [message, setMessage] = useState("");

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    newPassword: false,
    confirm: false,
  });

  const [passwordMessage, setPasswordMessage] = useState("");

  const [preferences, setPreferences] = useState({
    language: "English",
    timezone: "Asia/Kolkata",
    dateFormat: "DD/MM/YYYY",
    theme: "light",
  });

  const updateProfile = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const updateAvailability = (index, field, value) => {
    setAvailability((previous) =>
      previous.map((item, currentIndex) =>
        currentIndex === index
          ? { ...item, [field]: value }
          : item
      )
    );
  };

  const updateNotification = (id, field) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, [field]: !item[field] }
          : item
      )
    );
  };

  const updatePassword = (field, value) => {
    setPasswords((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((previous) => ({
      ...previous,
      [field]: !previous[field],
    }));
  };

  const updatePreference = (field, value) => {
    setPreferences((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const showSaveMessage = (section) => {
    setMessage(`${section} updated successfully in this demo session.`);

    window.setTimeout(() => {
      setMessage("");
    }, 3500);
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();

    setPasswordMessage("");

    if (!passwords.current || !passwords.newPassword || !passwords.confirm) {
      setPasswordMessage("Please complete all password fields.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      setPasswordMessage(
        "Your new password must contain at least 8 characters."
      );
      return;
    }

    if (passwords.newPassword !== passwords.confirm) {
      setPasswordMessage("The new passwords do not match.");
      return;
    }

    setPasswordMessage(
      "Password validation passed. Connect the backend password endpoint to complete the update."
    );

    setPasswords({
      current: "",
      newPassword: "",
      confirm: "",
    });
  };

  const handleNavigation = (id) => {
    setActiveSection(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="settings-page">
      <PageHeader
        eyebrow="ACCOUNT MANAGEMENT"
        title="Settings"
        description="Manage your profile, practice preferences and account security."
      />

      {message && (
        <div className="settings-success-message">
          <Check size={17} />
          <span>{message}</span>
        </div>
      )}

      <div className="settings-layout">

        {/* Settings Navigation */}

        <aside className="settings-navigation">
          <div className="settings-nav-heading">
            <h3>Settings</h3>
            <p>Manage your account</p>
          </div>

          <nav>
            {settingsNavigation.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  className={`settings-nav-item ${
                    activeSection === item.id ? "active" : ""
                  }`}
                  onClick={() => handleNavigation(item.id)}
                >
                  <Icon size={18} />

                  <span>{item.label}</span>

                  <ChevronRight size={15} className="nav-chevron" />
                </button>
              );
            })}
          </nav>

          <div className="settings-help-card">
            <div className="settings-help-icon">
              <Info size={19} />
            </div>

            <h4>Need assistance?</h4>

            <p>
              Contact our support team if you need help managing your
              therapist account.
            </p>

            <a href="mailto:support@unfazed.com">
              Contact support
            </a>
          </div>
        </aside>

        {/* Main Settings Content */}

        <main className="settings-content">

          {/* Personal Profile */}

          <SettingsSection
            id="profile"
            title="Personal Profile"
            description="Manage the personal information associated with your account."
          >
            <div className="settings-profile-overview">
              <div className="settings-avatar">
                AS
                <button
                  type="button"
                  title="Profile photo upload will be available after backend integration"
                  className="settings-avatar-edit"
                >
                  <Camera size={15} />
                </button>
              </div>

              <div>
                <h3>
                  {profile.firstName} {profile.lastName}
                </h3>

                <p>{profile.designation}</p>

                <span className="settings-profile-status">
                  <span />
                  Active account
                </span>
              </div>
            </div>

            <div className="settings-form-grid">
              <FormField
                label="First name"
                value={profile.firstName}
                onChange={(e) =>
                  updateProfile("firstName", e.target.value)
                }
              />

              <FormField
                label="Last name"
                value={profile.lastName}
                onChange={(e) =>
                  updateProfile("lastName", e.target.value)
                }
              />

              <FormField
                label="Email address"
                value={profile.email}
                type="email"
                icon={Mail}
                onChange={(e) =>
                  updateProfile("email", e.target.value)
                }
              />

              <FormField
                label="Phone number"
                value={profile.phone}
                icon={Phone}
                onChange={(e) =>
                  updateProfile("phone", e.target.value)
                }
              />
            </div>

            <div className="settings-section-footer">
              <SettingsSaveButton
                onClick={() => showSaveMessage("Personal profile")}
              />
            </div>
          </SettingsSection>

          {/* Professional Details */}

          <SettingsSection
            id="professional"
            title="Professional Details"
            description="Present your professional qualifications and areas of expertise."
          >
            <div className="settings-form-grid">
              <FormField
                label="Professional designation"
                value={profile.designation}
                onChange={(e) =>
                  updateProfile("designation", e.target.value)
                }
              />

              <FormField
                label="Highest qualification"
                value={profile.qualification}
                onChange={(e) =>
                  updateProfile("qualification", e.target.value)
                }
              />

              <FormField
                label="Years of experience"
                value={profile.experience}
                type="number"
                onChange={(e) =>
                  updateProfile("experience", e.target.value)
                }
              />

              <FormField
                label="Professional license number"
                value={profile.license}
                onChange={(e) =>
                  updateProfile("license", e.target.value)
                }
              />

              <div className="settings-field full-width">
                <label>Specialization</label>

                <select
                  value={profile.specialization}
                  onChange={(e) =>
                    updateProfile("specialization", e.target.value)
                  }
                >
                  <option>Anxiety & Stress Management</option>
                  <option>Relationship Counseling</option>
                  <option>Child & Adolescent Psychology</option>
                  <option>Clinical Psychology</option>
                  <option>Trauma & PTSD</option>
                  <option>Family Therapy</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="settings-section-footer">
              <SettingsSaveButton
                onClick={() => showSaveMessage("Professional details")}
              />
            </div>
          </SettingsSection>

          {/* Practice Information */}

          <SettingsSection
            id="practice"
            title="Practice Information"
            description="Manage the details of your clinic or independent practice."
          >
            <div className="settings-form-grid">
              <FormField
                label="Practice name"
                value={profile.practiceName}
                onChange={(e) =>
                  updateProfile("practiceName", e.target.value)
                }
                icon={Building2}
              />

              <FormField
                label="Website"
                value={profile.website}
                onChange={(e) =>
                  updateProfile("website", e.target.value)
                }
                icon={Globe}
              />

              <FormField
                label="Address / Area"
                value={profile.address}
                onChange={(e) =>
                  updateProfile("address", e.target.value)
                }
                icon={MapPin}
              />

              <FormField
                label="City"
                value={profile.city}
                onChange={(e) =>
                  updateProfile("city", e.target.value)
                }
              />

              <FormField
                label="Country"
                value={profile.country}
                onChange={(e) =>
                  updateProfile("country", e.target.value)
                }
              />
            </div>

            <div className="settings-section-footer">
              <SettingsSaveButton
                onClick={() => showSaveMessage("Practice information")}
              />
            </div>
          </SettingsSection>

          {/* Availability */}

          <SettingsSection
            id="availability"
            title="Working Availability"
            description="Set your regular working hours. These preferences can be used by the scheduling module."
          >
            <div className="availability-info">
              <Clock3 size={19} />

              <p>
                Set the days and time slots when clients can request
                appointments.
              </p>
            </div>

            <div className="availability-table">
              <div className="availability-table-header">
                <span>Working day</span>
                <span>Availability</span>
                <span>Start time</span>
                <span>End time</span>
              </div>

              {availability.map((item, index) => (
                <div className="availability-row" key={item.day}>
                  <span className="availability-day">
                    {item.day}
                  </span>

                  <label className="settings-switch">
                    <input
                      type="checkbox"
                      checked={item.enabled}
                      onChange={() =>
                        updateAvailability(
                          index,
                          "enabled",
                          !item.enabled
                        )
                      }
                    />

                    <span className="settings-switch-slider" />
                  </label>

                  <input
                    type="time"
                    value={item.start}
                    disabled={!item.enabled}
                    onChange={(e) =>
                      updateAvailability(index, "start", e.target.value)
                    }
                  />

                  <input
                    type="time"
                    value={item.end}
                    disabled={!item.enabled}
                    onChange={(e) =>
                      updateAvailability(index, "end", e.target.value)
                    }
                  />
                </div>
              ))}
            </div>

            <div className="settings-section-footer">
              <SettingsSaveButton
                onClick={() => showSaveMessage("Availability")}
              />
            </div>
          </SettingsSection>

          {/* Notifications */}

          <SettingsSection
            id="notifications"
            title="Notification Preferences"
            description="Choose how and when you want to receive updates."
          >
            <div className="notification-table">
              <div className="notification-table-header">
                <span>Notification type</span>
                <span>Email</span>
                <span>In-app</span>
              </div>

              {notifications.map((item) => (
                <div className="notification-row" key={item.id}>
                  <div className="notification-description">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>

                  <label className="settings-switch">
                    <input
                      type="checkbox"
                      checked={item.email}
                      onChange={() =>
                        updateNotification(item.id, "email")
                      }
                    />

                    <span className="settings-switch-slider" />
                  </label>

                  <label className="settings-switch">
                    <input
                      type="checkbox"
                      checked={item.push}
                      onChange={() =>
                        updateNotification(item.id, "push")
                      }
                    />

                    <span className="settings-switch-slider" />
                  </label>
                </div>
              ))}
            </div>

            <div className="settings-section-footer">
              <SettingsSaveButton
                onClick={() => showSaveMessage("Notification preferences")}
              />
            </div>
          </SettingsSection>

          {/* Security */}

          <SettingsSection
            id="security"
            title="Account Security"
            description="Protect your account by maintaining strong authentication credentials."
          >
            <div className="security-notice">
              <ShieldCheck size={22} />

              <div>
                <h4>Keep your account secure</h4>

                <p>
                  Use a strong, unique password. Never share your login
                  credentials with anyone.
                </p>
              </div>
            </div>

            <form
              className="password-form"
              onSubmit={handlePasswordSubmit}
            >
              <h3>Change password</h3>

              {[
                {
                  id: "current",
                  label: "Current password",
                },
                {
                  id: "newPassword",
                  label: "New password",
                },
                {
                  id: "confirm",
                  label: "Confirm new password",
                },
              ].map((field) => (
                <div className="settings-field" key={field.id}>
                  <label>{field.label}</label>

                  <div className="settings-input-wrapper password-input">
                    <LockKeyhole size={17} />

                    <input
                      type={
                        showPasswords[field.id]
                          ? "text"
                          : "password"
                      }
                      value={passwords[field.id]}
                      onChange={(e) =>
                        updatePassword(field.id, e.target.value)
                      }
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        togglePasswordVisibility(field.id)
                      }
                      aria-label={`Toggle ${field.label} visibility`}
                    >
                      {showPasswords[field.id] ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>
                  </div>
                </div>
              ))}

              {passwordMessage && (
                <div className="password-feedback">
                  <AlertCircle size={17} />
                  <span>{passwordMessage}</span>
                </div>
              )}

              <button type="submit" className="settings-save-button">
                <LockKeyhole size={16} />
                Validate password change
              </button>
            </form>
          </SettingsSection>

          {/* Account Preferences */}

          <SettingsSection
            id="preferences"
            title="Account Preferences"
            description="Customize how UNFAZED appears and works for your account."
          >
            <div className="settings-form-grid">
              <div className="settings-field">
                <label>Language</label>

                <select
                  value={preferences.language}
                  onChange={(e) =>
                    updatePreference("language", e.target.value)
                  }
                >
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Kannada</option>
                </select>
              </div>

              <div className="settings-field">
                <label>Timezone</label>

                <select
                  value={preferences.timezone}
                  onChange={(e) =>
                    updatePreference("timezone", e.target.value)
                  }
                >
                  <option value="Asia/Kolkata">
                    India Standard Time (IST)
                  </option>
                  <option value="Asia/Dubai">
                    Gulf Standard Time
                  </option>
                  <option value="Europe/London">
                    Greenwich Mean Time
                  </option>
                  <option value="America/New_York">
                    Eastern Time
                  </option>
                </select>
              </div>

              <div className="settings-field">
                <label>Date format</label>

                <select
                  value={preferences.dateFormat}
                  onChange={(e) =>
                    updatePreference("dateFormat", e.target.value)
                  }
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>

              <div className="settings-field">
                <label>Appearance</label>

                <select
                  value={preferences.theme}
                  onChange={(e) =>
                    updatePreference("theme", e.target.value)
                  }
                >
                  <option value="light">Light mode</option>
                  <option value="dark">Dark mode</option>
                  <option value="system">System default</option>
                </select>
              </div>
            </div>

            <div className="settings-section-footer">
              <SettingsSaveButton
                onClick={() => showSaveMessage("Account preferences")}
              />
            </div>
          </SettingsSection>

          <div className="settings-bottom-note">
            <CalendarDays size={17} />

            <p>
              Your account settings help personalize your UNFAZED
              workspace. Changes in this frontend demo are held in
              local component state and are not saved to a server.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Settings;