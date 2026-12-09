import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  CalendarDays,
  MessageCircle,
  CreditCard,
  UserRound,
  Settings,
  LogOut,
  Menu,
  X,
  Leaf,
  Heart
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import "../styles/clientDashboard.css";

function ClientLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  const clientName =
    user?.fullName || user?.name || "Client";

  const firstName = clientName.split(" ")[0];

  const navigation = [
    {
      label: "Overview",
      path: "/client/dashboard",
      icon: LayoutDashboard,
      end: true
    },
    {
      label: "My Sessions",
      path: "/client/dashboard/sessions",
      icon: CalendarDays
    },
    {
      label: "Messages",
      path: "/client/dashboard/messages",
      icon: MessageCircle
    },
    {
      label: "Payments",
      path: "/client/dashboard/payments",
      icon: CreditCard
    },
    {
      label: "My Profile",
      path: "/client/dashboard/profile",
      icon: UserRound
    },
    {
      label: "Settings",
      path: "/client/dashboard/settings",
      icon: Settings
    }
  ];

  return (
    <div className="client-dashboard-layout">

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className="client-sidebar-overlay"
          onClick={closeMenu}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`client-sidebar ${
          menuOpen ? "client-sidebar-open" : ""
        }`}
      >

        <div className="client-sidebar-brand">
          <div className="client-brand-icon">
            <Leaf size={21} />
          </div>

          <span>
            UNFAZED<span className="client-brand-dot">.</span>
          </span>

          <button
            className="client-close-menu"
            onClick={closeMenu}
            aria-label="Close navigation"
          >
            <X size={21} />
          </button>
        </div>

        <div className="client-sidebar-welcome">
          <span className="client-sidebar-eyebrow">
            YOUR PERSONAL SPACE
          </span>

          <h3>Hello, {firstName}</h3>

          <p>
            Your wellbeing journey starts here.
          </p>
        </div>

        <nav className="client-navigation">

          <span className="client-nav-heading">
            MENU
          </span>

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `client-nav-link ${
                    isActive ? "active" : ""
                  }`
                }
                onClick={closeMenu}
              >
                <Icon size={19} />

                <span>{item.label}</span>
              </NavLink>
            );
          })}

        </nav>

        <div className="client-sidebar-bottom">

          <div className="client-sidebar-support">
            <div className="client-support-icon">
              <Heart size={19} />
            </div>

            <h4>Take it one day at a time.</h4>

            <p>
              Small steps are still progress.
            </p>
          </div>

          <button
            className="client-logout-button"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            <span>Log out</span>
          </button>

        </div>

      </aside>

      {/* Main content */}
      <div className="client-main">

        <header className="client-topbar">

          <button
            className="client-menu-button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={22} />
          </button>

          <div className="client-topbar-left">
            <span>YOUR WELLBEING SPACE</span>
            <h2>Client Portal</h2>
          </div>

          <div className="client-topbar-user">

            <div className="client-user-details">
              <strong>{clientName}</strong>
              <span>Client</span>
            </div>

            <div className="client-avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>

          </div>

        </header>

        <main className="client-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default ClientLayout;