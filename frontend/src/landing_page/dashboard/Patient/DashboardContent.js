function DashboardContent() {
  return (
    <div className="dashboard-content p-4">

      {/* Welcome Section */}
      <div className="welcome-card">
        <h2>
          Welcome👋
        </h2>

        <p>
          Manage your appointments and medical reports easily.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="row g-4 mb-4">

        {/* Card 1 */}
        <div className="col-md-4">
          <div className="summary-card">
            <h5>📅Appointments</h5>

            <h2>2</h2>

            <p>Upcoming appointments</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4">
          <div className="summary-card">
            <h5>📄 Reports</h5>

            <h2>5</h2>

            <p>Medical reports uploaded</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4">
          <div className="summary-card">
            <h5>👨‍⚕️ Doctors</h5>

            <h2>3</h2>

            <p>Doctors consulted</p>
          </div>
        </div>

      </div>

      {/* Recent Appointments */}
      <div className="appointments-card">

        <h4>
          Recent Appointments
        </h4>

        <table className="table">

          <thead>
            <tr>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            <tr>
              <td>Dr. Asha Mehta</td>
              <td>25 Feb 2025</td>
              <td>10:00 AM</td>

              <td>
                <span className="badge bg-success">
                  Confirmed
                </span>
              </td>
            </tr>

            <tr>
              <td>Dr. Raman Joshi</td>
              <td>28 Feb 2025</td>
              <td>11:30 AM</td>

              <td>
                <span className="badge bg-warning text-dark">
                  Pending
                </span>
              </td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default DashboardContent;