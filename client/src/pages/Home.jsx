import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import Footer from "../components/layout/Footer";
import HowItWorks from "../components/home/HowItWorks";
import CallToAction from "../components/home/CallToAction";

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Hero />
      <HowItWorks />
      <CallToAction />
      <Footer />
    </div>
  );
};

export default Home;