import Navbar from "./Navbar";
import Hero from "./Hero";
import CampaignBanner from "./CampaignBanner";
import LoanProducts from "./LoanProducts";
import EMICalculator from "./EMICalculator";
import WhyNivara from "./WhyNivara";
import AboutUs from "./AboutUs";
import Footer from "./Footer";
import AboutUsSection from "./AboutUs";

const Home = () => {
  return (
    <div className="min-h-screen bg-soft-bg font-sans text-gray-800">
      <Navbar />

      <main>
        <Hero />
        <CampaignBanner />
        <LoanProducts />
        <WhyNivara />
        <AboutUs />
        <EMICalculator />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
