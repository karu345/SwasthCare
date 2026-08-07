import Footer from "../Footer";
import Navbar from "../Navbar";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function DoctorSignUp() {
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      navigate("/doctor-login");
    }, 1500);
  };
  return (
    <div>
      <Navbar />
      <div className="container py-3">
        <div className="row align-items-center">
          <div className="col-md-6 text-center mb-4 mb-md-0">
            <img
              src="/media/images/Doctor.png"
              alt="Illustration"
              style={{ maxWidth: "90%" }}
              className="hero-float"
            />
          </div>

          <div className="col-md-6 p-4">
            <h2 className="fw-bold mb-2">Create Account</h2>
            <p className="text-muted">
              Join SwasthCare to track your health easily
            </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-2">
                <label className="form-label">Full Name</label>
                <div className="input-group">
                  <span className="input-group-text">👤</span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              </div>

              <div className="mb-2">
                <label className="form-label">Email</label>
                <div className="input-group">
                  <span className="input-group-text">📧</span>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="mb-2">
                <label className="form-label">Password</label>
                <div className="input-group">
                  <span className="input-group-text">🔒</span>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </div>

              <div className="mb-2">
                <label className="form-label">Specialization</label>
                <div className="input-group">
                  <span className="input-group-text">🩺</span>
                  <select className="form-control" required>
                    <option value="">Select specialization</option>
                    <option>Cardiologist</option>
                    <option>Dentist</option>
                    <option>Dermatologist</option>
                    <option>Neurologist</option>
                    <option>Pediatrician</option>
                    <option>Orthopedic</option>
                    <option>General Physician</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">License Number</label>
                <div className="input-group">
                  <span className="input-group-text">🪪</span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your license number"
                    required
                  />
                </div>
              </div>

              <button
                className="btn btn-primary w-100 sc-btn"
                style={{ backgroundColor: "#4dc0c0", borderColor: "#4dc0c0" }}
                type="submit"
              >
                Create Account
              </button>
            </form>

            <p className="mt-3">
              Already have an account?
              <Link
                to="/doctor-login"
                className="ms-1 text-primary fw-semibold"
              >
                Login
              </Link>
            </p>

            {submitted && (
              <div className="alert alert-success text-center mt-3 p-2">
                &#x2714; Account created successfully! Redirecting to login...
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default DoctorSignUp;
