import Footer from "../Footer";
import Navbar from "../Navbar";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function DoctorLogIn() {
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      navigate("/doctor-dashboard");
    }, 1500);
  };
  return (
    <div>
      <Navbar />
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-md-6 text-center mb-4 mb-md-0">
            <img
              src="/media/images/Doctor.png"
              alt="Illustration"
              className="hero-float"
              style={{ maxWidth: "90%" }}
            />
          </div>

          <div className="col-md-6 p-4">
            <h2 className="fw-bold mb-3" style={{ color: "#0b5566" }}>
              Doctor Login
            </h2>
            <p className="text-muted">
              Login to your account to manage appointments
            </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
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

              <div className="mb-3">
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

              <button
                className="btn btn-primary w-100 sc-btn"
                style={{ backgroundColor: "#4dc0c0", borderColor: "#4dc0c0" }}
                type="submit"
              >
                Login
              </button>
            </form>

            <p className="mt-3">
              Don't have an account?
              <Link
                to="/doctor-signup"
                className="ms-1 text-primary fw-semibold"
              >
                Signup
              </Link>
            </p>

            {submitted && (
              <div className="alert alert-success text-center mt-3 p-2">
                &#x2714; Login Successful
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default DoctorLogIn;
