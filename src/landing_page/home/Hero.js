import { Link } from "react-router-dom";

function Hero() {
    return ( 
        <div className="container p-4">
            <div className="row">
                <div className="col py-5 px-5 mt-5">
                    <h1 className="display-4 fw-semibold">Healthy You, Always.</h1>
                    <p className="lead fs-4">Your trusted platform for managing appointments and reports.</p>
                    <Link className="btn btn-primary btn-lg px-5 sc-btn" to={'/patient-login'} style={{backgroundColor: "#4dc0c0", borderColor: "#4dc0c0"}}>Get Started <i class="fa fa-arrow-right"></i></Link>
                </div>
                <div className="col">
                    <img src='media/images/hero.png' alt="Hero" className="img-fluid hero-float" style={{maxWidth: '87%'}} />
                </div>
            </div>
        </div>
     );
}

export default Hero;