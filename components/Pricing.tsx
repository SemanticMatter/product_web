"use client";

import { siteContent } from "@/lib/content";
import { Check } from "lucide-react";

export default function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-xs font-bold uppercase tracking-wide border border-amber-500/20">Suggestion Only</span>
          <h2 className="text-3xl font-bold text-white mt-4 mb-4">Packaging Tiers</h2>
          <p className="text-slate-400">Flexible deployment models to match your maturity.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {siteContent.pricing.map((tier, i) => (
            <div 
                key={tier.tier} 
                className={`rounded-2xl p-8 border flex flex-col relative ${
                    tier.tier === "Professional" 
                    ? "bg-slate-800/80 border-primary-500/50 shadow-2xl shadow-primary-900/20 z-10 scale-105" 
                    : "bg-slate-900/40 border-slate-800"
                }`}
            >
                {tier.tier === "Professional" && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                        Most Popular
                    </div>
                )}
                
                <h3 className="text-xl font-bold text-white mb-2">{tier.tier}</h3>
                <p className="text-sm text-slate-400 mb-6 h-10">{tier.focus}</p>
                
                <div className="flex-grow space-y-4 mb-8">
                    {tier.features.map((feature, f) => (
                        <div key={f} className="flex items-start gap-3">
                            <Check className="w-5 h-5 text-primary-400 shrink-0" />
                            <span className="text-sm text-slate-300">{feature}</span>
                        </div>
                    ))}
                </div>

                <button className={`w-full py-3 rounded-lg font-medium transition-colors ${
                    tier.tier === "Professional"
                    ? "bg-primary-600 hover:bg-primary-500 text-white"
                    : "bg-slate-800 hover:bg-slate-700 text-slate-300"
                }`}>
                    Talk to Sales
                </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}