import { useState } from "react";
import { useLocation } from "react-router-dom";

import {
  Search,
  Bell,
  Menu,
  ChevronDown
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const pageTitles = {
  "/dashboard": "Overview",
  "/dashboard/clients": "Clients",
  "/dashboard/schedule": "Schedule",
  "/dashboard/notes": "Clinical Notes",
  "/dashboard/payments": "Payments",
  "/dashboard/messages": "Messages",
  "/dashboard/analytics": "Analytics",
  "/dashboard/settings": "Settings"
};

function Topbar({ onMenuClick }) {
  const location = useLocation();
  const { user } = useAuth();

  const [searchValue, setSearchValue] = useState("");

  const pageTitle =
    pageTitles[location.pathname] || "Workspace";

  const userName =
    user?.name || user?.fullName || "Therapist";

  return (
    <header className="app-topbar">
      <div className="topbar-left">
        <button
          className="topbar-menu-button"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={21} />
        </button>

        <div>
          <span className="topbar-breadcrumb">
            Workspace / {pageTitle}
          </span>

          <h2>{pageTitle}</h2>
        </div>
      </div>

      <div className="topbar-right">
        <label className="topbar-search">
          <Search size={17} />

          <input
            type="search"
            placeholder="Search your workspace..."
            value={searchValue}
            onChange={(event) =>
              setSearchValue(event.target.value)
            }
            aria-label="Search workspace"
          />

          <kbd>⌘ K</kbd>
        </label>

        <button
          className="notification-button"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={19} />
          <span className="notification-indicator"></span>
        </button>

        <div className="topbar-user">
          <div className="topbar-avatar">
            {userName
              .split(" ")
              .filter(Boolean)
              .slice(0, 2)
              .map((part) => part[0])
              .join("")
              .toUpperCase()}
          </div>

          <span>{userName}</span>

          <ChevronDown size={15} />
        </div>
      </div>
    </header>
  );
}

export default Topbar;