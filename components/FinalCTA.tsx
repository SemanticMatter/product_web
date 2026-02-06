import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-900 to-slate-900 border border-slate-800 shadow-2xl shadow-primary-900/20 text-center p-12 lg:p-20">
        
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 blur-[80px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-500/10 blur-[80px] rounded-full pointer-events-none" />

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 relative z-10">
          Make your data ecosystem <br />
          <span className="text-primary-300">discoverable and AI-ready.</span>
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8 relative z-10">
            <button className="px-8 py-3 bg-white text-slate-950 hover:bg-slate-100 rounded-lg font-bold transition-colors flex items-center gap-2">
                Request a Demo
                <ArrowRight size={18} />
            </button>
            <button className="px-8 py-3 bg-transparent border border-white/20 hover:bg-white/10 text-white rounded-lg font-bold transition-colors">
                Contact Sales
            </button>
        </div>
      </div>
    </section>
  );
}