import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { AuthProvider } from "./context/AuthContext";

import "./styles/global.css";
import "./styles/home.css";
import "./styles/auth.css";
import "./styles/dashboard.css";
import "./styles/dashboardLayout.css";
import "./styles/clients.css";
import "./styles/schedule.css";
import "./styles/notes.css";
import "./styles/payments.css";
import "./styles/analytics.css";
import "./styles/clientPortal.css";
import "./styles/responsive.css";
import "./styles/messages.css";
import "./styles/settings.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);