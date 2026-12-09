import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import TherapistLayout from "../layouts/TherapistLayout";
import Dashboard from "../pages/therapist/Dashboard";
import Clients from "../pages/therapist/Clients";
import Schedule from "../pages/therapist/Schedule";
import Notes from "../pages/therapist/Notes";
import Payments from "../pages/therapist/Payments";
import Messages from "../pages/therapist/Messages";
import Analytics from "../pages/therapist/Analytics";
import Settings from "../pages/therapist/Settings";

import ClientLayout from "../layouts/ClientLayout";
import ClientDashboard from "../pages/client/ClientDashboard";

import ClientPortal from "../pages/client/ClientPortal";
import BookingPage from "../pages/client/BookingPage";
import Payment from "../pages/client/Payment";

import { useAuth } from "../context/AuthContext";

// Protected route
function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="route-loading">
        Loading your workspace...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === "client") {
      return <Navigate to="/client/dashboard" replace />;
    }

    if (user.role === "therapist") {
      return <Navigate to="/dashboard" replace />;
    }

    return <Navigate to="/login" replace />;
  }

  return children;
}

function AppRoutes() {
  return (
    <Routes>

      {/* Public pages */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Therapist dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={["therapist"]}>
            <TherapistLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="clients" element={<Clients />} />
        <Route path="schedule" element={<Schedule />} />
        <Route path="notes" element={<Notes />} />
        <Route path="payments" element={<Payments />} />
        <Route path="messages" element={<Messages />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Authenticated client dashboard */}
      <Route
        path="/client/dashboard"
        element={
          <ProtectedRoute allowedRoles={["client"]}>
            <ClientLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ClientDashboard />} />
      </Route>

      {/* Public therapist client portal */}
      <Route path="/client/:slug" element={<ClientPortal />} />
      <Route path="/client/:slug/book" element={<BookingPage />} />
      <Route path="/client/:slug/payment" element={<Payment />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}

export default AppRoutes;