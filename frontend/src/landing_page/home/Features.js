function Features() {
    return ( 
        <div className="container py-5 px-5">
            <div className="row text-center">
                <h2>Why Choose SwasthCare?</h2>
                <div className="col-4 m-4 card shadow-sm p-3 text-center card card-hover"style={{ background:"#F4FAFC" , maxWidth:"300px"}}>
                   <div style={{ fontSize:"60px" }}>
                       <img src="media/images/card1.png" className="card-img-top hero-glow" alt="card_1" style={{maxWidth: '60%'}}/>
                   </div>
                    <h5 className="fw-bold">Consult Doctors</h5>
                    <p className="text-muted">Book appointments with specialists.</p>
                </div>
                <div className="col-4 m-4 card shadow-sm p-3 text-center card card-hover"style={{ background:"#F4FAFC" , maxWidth:"300px"}}>
                   <div style={{ fontSize:"60px" }} className="mb-3">
                       <img src="media/images/card2.png" className="card-img-top mt-4 hero-glow" alt="card_2" style={{maxWidth: '50%'}}/>
                   </div>
                    <h5 className="fw-bold">Upload Medical Reports</h5>
                    <p className="text-muted">Store and access your reports safely.</p>
                </div>
                <div className="col-4 m-4 card shadow-sm p-3 text-center card card-hover"style={{ background:"#F4FAFC" , maxWidth:"300px"}}>
                   <div style={{ fontSize:"60px" }} className="mb-3">
                       <img src="media/images/card3.png" className="card-img-top mt-5 hero-glow" alt="card_3" style={{maxWidth: '42%'}}/>
                   </div>
                    <h5 className="fw-bold mt-1">Track Appointments</h5>
                    <p className="text-muted">Keep up with your upcoming visits.</p>
                </div>
            </div>
        </div>
     );
}

export default Features;