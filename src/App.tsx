import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Growth from "./components/Growth";
import Features from "./components/Features";
import Discount from "./components/Discount";
import Templates from "./components/Templates";
import DomainSearch from "./components/DomainSearch";
import Showcase from "./components/Showcase";
import Steps from "./components/Steps";
import FAQ from "./components/FAQ";
import Support from "./components/Support";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Growth />
        <Features />
        <Discount />
        <Templates />
        <DomainSearch />
        <Showcase />
        <Steps />
        <FAQ />
        <Support />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
