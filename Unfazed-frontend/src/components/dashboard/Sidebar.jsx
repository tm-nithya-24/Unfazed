import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  CalendarDays,
  FileText,
  CreditCard,
  MessageSquare,
  ChartNoAxesCombined,
  Settings,
  HelpCircle,
  LogOut,
  X,
  Leaf
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const navigationGroups = [
  {
    label: "WORKSPACE",
    items: [
      {
        label: "Overview",
        path: "/dashboard",
        icon: LayoutDashboard,
        end: true
      },
      {
        label: "Clients",
        path: "/dashboard/clients",
        icon: Users
      },
      {
        label: "Schedule",
        path: "/dashboard/schedule",
        icon: CalendarDays
      },
      {
        label: "Clinical Notes",
        path: "/dashboard/notes",
        icon: FileText
      }
    ]
  },
  {
    label: "MANAGEMENT",
    items: [
      {
        label: "Payments",
        path: "/dashboard/payments",
        icon: CreditCard
      },
      {
        label: "Messages",
        path: "/dashboard/messages",
        icon: MessageSquare
      },
      {
        label: "Analytics",
        path: "/dashboard/analytics",
        icon: ChartNoAxesCombined
      }
    ]
  }
];

function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const therapistName =
    user?.name || user?.fullName || "Therapist";

  const therapistInitials = therapistName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <aside className={`app-sidebar ${isOpen ? "sidebar-open" : ""}`}>
      <div className="sidebar-brand">
        <div className="sidebar-brand-mark">
          <Leaf size={20} />
        </div>

        <span>
          UNFAZED<span className="brand-dot">.</span>
        </span>

        <button
          className="sidebar-close"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X size={20} />
        </button>
      </div>

      <div className="sidebar-workspace">
        <span className="workspace-avatar">U</span>

        <div>
          <strong>My Practice</strong>
          <span>Professional workspace</span>
        </div>
      </div>

      <nav className="sidebar-navigation">
        {navigationGroups.map((group) => (
          <div className="sidebar-group" key={group.label}>
            <p className="sidebar-group-label">{group.label}</p>

            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={18} strokeWidth={1.8} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <NavLink
          to="/dashboard/settings"
          onClick={onClose}
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
        >
          <Settings size={18} />
          <span>Settings</span>
        </NavLink>

        <a
          href="mailto:support@unfazed.com"
          className="sidebar-link"
        >
          <HelpCircle size={18} />
          <span>Help & Support</span>
        </a>

        <div className="sidebar-profile">
          <div className="profile-avatar">
            {therapistInitials || "T"}
          </div>

          <div className="profile-info">
            <strong>{therapistName}</strong>
            <span>Therapist account</span>
          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;