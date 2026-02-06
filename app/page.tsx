import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSolution from "@/components/ProblemSolution";
import Outcomes from "@/components/Outcomes";
import Architecture from "@/components/Architecture";
import Capabilities from "@/components/Capabilities";
import PersonasUseCases from "@/components/PersonasUseCases";
import SecurityTrust from "@/components/SecurityTrust";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar />
      <Hero />
      <ProblemSolution />
      <Outcomes />
      <Architecture />
      <Capabilities />
      <PersonasUseCases />
      <SecurityTrust />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}