import { Link } from "react-router-dom";

function PatientNav() {
  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{ backgroundColor: "#F4FAFC" }}
    >
      <div className="container">
        <div className="navbar-brand d-flex align-items-center">
          <img
            src="media/images/logo.png"
            className="heartbeat"
            alt="logo"
            style={{ width: "40px", marginRight: "8px" }}
          />
          <img
            src="media/images/name.png"
            alt="name"
            style={{ width: "140px" }}
          />
        </div>

        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link active fw-semibold" to={"/patient-login"}>
                <span
                  className="btn btn-primary ms-3 px-3 sc-btn"
                  role="button"
                  style={{ backgroundColor: "#4dc0c0", borderColor: "#4dc0c0" }}
                >
                  Logout
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default PatientNav;
