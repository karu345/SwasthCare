import Hero from "./Hero";
import Features from "./Features";
import Navbar from "../Navbar";
import Footer from "../Footer";

function HomePage() {
    return ( 
        <>
           <Navbar />
           <Hero />
           <Features />
           <Footer />
        </>
     );
}

export default HomePage;