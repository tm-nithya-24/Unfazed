import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

function TherapistLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="therapist-app">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {sidebarOpen && (
        <button
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <main className="therapist-main">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />

        <div className="therapist-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default TherapistLayout;