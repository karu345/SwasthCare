import Footer from "../Footer";
import Navbar from "../Navbar";
import { useState } from "react";
import { Link } from "react-router-dom";

function LogIn() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };
  return (
    <div>
      <Navbar />
      <div className="container py-5">
        <div className="row align-items-center">
          
          <div className="col-md-6 text-center mb-4 mb-md-0">
            <img
              src="/media/images/log.png"
              alt="Illustration"
              className="hero-float"
              style={{maxWidth: '95%'}}
            />
          </div>

          <div className="col-md-6 p-4">
            <h2 className="fw-bold mb-3" style={{ color: "#0b5566" }}>
              Welcome Back &#128075;
            </h2>
            <p className="text-muted">Login to continue your health journey</p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" required />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" required />
              </div>

              <button className="btn btn-primary w-100 sc-btn" style={{backgroundColor: "#4dc0c0", borderColor: "#4dc0c0"}} type="submit">
                Login
              </button>
            </form>

            <p className="mt-3">
              Don't have an account?
              <Link to="/signup" className="ms-1 text-primary fw-semibold">
                Signup
              </Link>
            </p>

            {submitted && (
              <div className="alert alert-success text-center mt-3 p-2">
                &#x2714; Login Successful (Demo)
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default LogIn;
