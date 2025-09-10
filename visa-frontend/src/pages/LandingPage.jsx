import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24"> {/* Add padding for fixed navbar */}
        <HeroSection />
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
