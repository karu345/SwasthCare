import { useState } from "react";
function Appointments() {
  const [booked, setBooked] = useState(false);

  const handleBooking = () => {
    setBooked(true);

    setTimeout(() => {
      setBooked(false);
    }, 3000);
  };
  return (
    <div className="appointments-content p-4">
      {/* Heading Card */}
      <div className="appointments-header">
        <div>
          <h2>Appointments 📅</h2>

          <p>Book and manage your upcoming appointments.</p>
        </div>
      </div>

      {/* Book Appointment Form */}
      <div className="booking-card">
        <h4>Book New Appointment</h4>

        <div className="row g-4">
          {/* Doctor */}
          <div className="col-md-4">
            <label className="form-label">Select Doctor</label>

            <select className="form-select">
              <option>Dr. Asha Mehta</option>
              <option>Dr. Raman Joshi</option>
              <option>Dr. Priya Sharma</option>
            </select>
          </div>

          {/* Date */}
          <div className="col-md-4">
            <label className="form-label">Appointment Date</label>

            <input type="date" className="form-control" />
          </div>

          {/* Time */}
          <div className="col-md-4">
            <label className="form-label">Appointment Time</label>

            <input type="time" className="form-control" />
          </div>
        </div>

        <button className="confirm-btn mt-4" onClick={handleBooking}>
          Confirm Appointment
        </button>
        {booked && (
          <div className="alert alert-success mt-3">
            Appointment Booked Successfully!
          </div>
        )}
      </div>

      {/* Upcoming Appointments */}
      <div className="upcoming-card">
        <h4>Upcoming Appointments</h4>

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
                <span className="badge bg-success">Confirmed</span>
              </td>
            </tr>

            <tr>
              <td>Dr. Raman Joshi</td>
              <td>28 Feb 2025</td>
              <td>11:30 AM</td>

              <td>
                <span className="badge bg-warning text-dark">Pending</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default Appointments;
