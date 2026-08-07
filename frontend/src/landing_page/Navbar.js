import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{ backgroundColor: "#F4FAFC" }}
    >
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to={"/"}>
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
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link active fw-semibold" to={"/"}>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active fw-semibold" to={"/about"}>
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link active fw-semibold" to={"/contact"}>
                Contact
              </Link>
            </li>

            <li className="nav-item dropdown">
              <span
                className="dropdown-toggle btn btn-primary ms-3 px-3 sc-btn"
                role="button"
                data-bs-toggle="dropdown"
                style={{ backgroundColor: "#4dc0c0", borderColor: "#4dc0c0" }}
              >
                Login
              </span>
              <ul className="dropdown-menu">
                <li>
                  <Link className="dropdown-item" to="/patient-login">
                    Patient Login
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/doctor-login">
                    Doctor Login
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
