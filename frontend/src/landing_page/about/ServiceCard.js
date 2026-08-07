function ServiceCard() {
    return ( 
        <div className="container px-5">
            <div className="row">
                <div className="col-4 m-4 card shadow-sm p-3 text-center card"style={{ background:"#F4FAFC" , maxWidth:"300px"}}>
                   <div style={{ fontSize:"60px" }}>
                       <img src="media/images/card1.png" className="card-img-top" alt="card_1" style={{maxWidth: '60%'}}/>
                   </div>
                    <h5 className="fw-bold">Consult Doctors</h5>
                    <p className="text-muted">Book appointments with specialists.</p>
                </div>
                <div className="col-4 m-4 card shadow-sm p-3 text-center card"style={{ background:"#F4FAFC" , maxWidth:"300px"}}>
                   <div style={{ fontSize:"60px" }} className="mb-3">
                       <img src="media/images/card2.png" className="card-img-top mt-4" alt="card_2" style={{maxWidth: '50%'}}/>
                   </div>
                    <h5 className="fw-bold">Medical Report Storage</h5>
                    <p className="text-muted">Securely store and manage your medical records.</p>
                </div>
                <div className="col-4 m-4 card shadow-sm p-3 text-center card"style={{ background:"#F4FAFC" , maxWidth:"300px"}}>
                   <div style={{ fontSize:"60px" }} className="mb-3">
                       <img src="media/images/card3.png" className="card-img-top mt-5" alt="card_3" style={{maxWidth: '42%'}}/>
                   </div>
                    <h5 className="fw-bold mt-1">Appointments Management</h5>
                    <p className="text-muted">Schedule and manage your appointments.</p>
                </div>
            </div>
        </div>
     );
}

export default ServiceCard;