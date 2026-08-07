import Navbar from "./DashNav";
function DoctorDashboard() {
  return (
    <div className="dashboard-page">
      <Navbar />
      {/* Main Content */}
      <div className="container dashboard-wrapper">
        <div className="welcome-section">
          <h2 className="dashboard-heading">
            Welcome Dr<span className="wave">👋</span>
          </h2>

          {/* cards + table here */}
        </div>
        <div className="row mt-4">
          <div className="col-md-4">
            <div className="card stat-card">
              <h6>Today's Appointments</h6>
              <h3>2</h3>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card stat-card">
              <h6>Total Patients</h6>
              <h3>14</h3>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card stat-card">
              <h6>Pending Reports</h6>
              <h3>1</h3>
            </div>
          </div>
        </div>
        <h4 className="mt-5">Today's Appointments</h4>

        <table className="table mt-3">
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Time</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Rahul Sharma</td>
              <td>10:00 AM</td>
            </tr>

            <tr>
              <td>Anita Patel</td>
              <td>11:30 AM</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DoctorDashboard;
