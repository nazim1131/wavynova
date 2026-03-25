import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import Hero from "../../components/landing/Hero";
import Features from "../../components/landing/Features";
import Benefits from "../../components/landing/Benefits";
import CardShowcase from "../../components/landing/CardShowcase";
import HowItWorks from "../../components/landing/HowItWorks";

export default function Landing() {
  return (
    <div className="bg-[var(--color-bg)] min-h-screen space-y-0">
      <Navbar />
      <Hero />
      <Features />
      <Benefits />
      <CardShowcase />
      <HowItWorks />
      <Footer />
    </div>
  );
}
