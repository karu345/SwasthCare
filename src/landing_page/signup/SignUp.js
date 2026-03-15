import Footer from "../Footer";
import Navbar from "../Navbar";
import { useState } from "react";
import { Link } from "react-router-dom";

function SignUp() {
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
              style={{maxWidth: '95%'}}
              className="hero-float"
            />
          </div>

          <div className="col-md-6 p-4">
            <h2 className="fw-bold mb-3">
              Create Account
            </h2>
            <p className="text-muted">
              Join SwasthCare to track your health easily
            </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" required />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" required />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" required />
              </div>

              <button className="btn btn-primary w-100 sc-btn" style={{backgroundColor: "#4dc0c0", borderColor: "#4dc0c0"}} type="submit">
                Create Account
              </button>
            </form>

            <p className="mt-3">
              Already have an account?
              <Link to="/login" className="ms-1 text-primary fw-semibold">
                Login
              </Link>
            </p>

            {submitted && (
              <div className="alert alert-success text-center mt-3 p-2">
                &#x2714; Account Created (Demo)
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default SignUp;
