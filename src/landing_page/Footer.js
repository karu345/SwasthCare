import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="text-center text-lg-start text-muted mt-5" style={{backgroundColor: '#F4FAFC'}}>
      
      <section className="d-flex justify-content-center justify-content-lg-between p-4 border-bottom">
        <div className="me-5 d-none d-lg-block fw-semibold">
          Stay connected with us for better healthcare.
        </div>
      </section>
      <section>
        <div className="container text-center text-md-start mt-4">
          <div className="row mt-3">
            
            <div className="col-md-4 col-lg-4 col-xl-3 mx-auto mb-4">
              
                <img
                  src="media/images/logo.png"
                  className="heartbeat"
                  alt="logo"
                  style={{ width: "35px", marginRight: "8px" }}
                />
                <img
                  src="media/images/name.png"
                  alt="name"
                  style={{ width: "120px" }}
                />
              
              <p>Your trusted partner for digital healthcare.</p>
            </div>

            <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
              <h6 className="fw-bold mb-3">Quick Links</h6>
              <p>
                <Link className="text-reset text-decoration-none" to={'/'}>
                  Home
                </Link>
              </p>
              <p>
                <Link className="text-reset text-decoration-none" to={'/about'}>
                  About
                </Link>
              </p>
              <p>
                <Link className="text-reset text-decoration-none" to={'/contact'}>
                  Contact
                </Link>
              </p>
            </div>

            <div className="col-md-4 col-lg-4 col-xl-3 mx-auto mb-4">
              <h6 className="fw-bold mb-3">Contact</h6>
              <p>Email: support@swasthcare.com</p>
              <p>Phone: +91 99XXXXXXXX</p>
              <p>New Delhi, India</p>
            </div>
          </div>
        </div>
      </section>

      <div className="text-center p-3 bg-light">
        &copy; {new Date().getFullYear()} SwasthCare — All Rights Reserved
      </div>
    </footer>
  );
}

export default Footer;
