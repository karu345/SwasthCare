import Footer from "../Footer";
import Navbar from "../Navbar";
import { useState } from "react";

function Form() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 2000);
  };
  return (
    <div>
      <Navbar />
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-md-6 text-center mb-4 mb-md-0">
            <img
              src="media/images/Contact.png"
              alt="Contact Doctor"
              style={{ width: "75%" }}
              className="hero-float"
            />
          </div>

          <div className="col-md-6">
            <h2 className="fw-bold mb-3" style={{ color: "#0b5566" }}>
              Contact Us
            </h2>
            <p className="text-muted mb-4">
              Have questions? We're here to support you.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <div className="input-group">
                  <span className="input-group-text">👤</span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                    required
                  />
                </div>
              </div>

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
                <label className="form-label">Message</label>
                <div className="input-group">
                  <span className="input-group-text">💬</span>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Write your message..."
                    required
                  ></textarea>
                </div>
              </div>

              <button
                className="btn btn-primary sc-btn"
                style={{ backgroundColor: "#4dc0c0", borderColor: "#4dc0c0" }}
                type="submit"
              >
                Send Message
              </button>
            </form>

            {sent && (
              <div className="alert alert-success text-center mt-3 p-2">
                &#x2714; Message Sent Successfully!
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Form;
