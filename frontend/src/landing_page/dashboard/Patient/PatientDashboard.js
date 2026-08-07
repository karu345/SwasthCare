import { useState } from "react";
import Navbar from "./PatientNav";
import DashboardContent from "./DashboardContent";
import Appointments from "./Appointments";
import Reports from "./Reports";
function PatientDashboard() {
  const [active, setActive] = useState("dashboard");
  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <div className="sidebar">
          <div className="sidebar-menu">
            <p
              className={`sidebar-item ${active === "dashboard" ? "active" : ""}`}
              onClick={() => setActive("dashboard")}
            >
              🏠 Dashboard
            </p>
            <p
              className={`sidebar-item ${active === "appointments" ? "active" : ""}`}
              onClick={() => setActive("appointments")}
            >
              📅 Appointments
            </p>
            <p
              className={`sidebar-item ${active === "reports" ? "active" : ""}`}
              onClick={() => setActive("reports")}
            >
              📄 Reports
            </p>
          </div>
        </div>
        <div className="main-content">
          {active === "dashboard" && <DashboardContent />}

          {active === "appointments" && <Appointments />}

          {active === "reports" && <Reports />}
        </div>
      </div>
    </div>
  );
}

export default PatientDashboard;
