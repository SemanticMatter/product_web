"use client";

import { useState } from "react";
import { siteContent } from "@/lib/content";
import { motion } from "framer-motion";
import { User, Code2, Briefcase } from "lucide-react";

const icons = {
  "business": Briefcase,
  "non-technical": User,
  "technical": Code2
};

export default function PersonasUseCases() {
  const [selectedPersona, setSelectedPersona] = useState(siteContent.personas[0]);

  return (
    <section id="use-cases" className="py-24 relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute right-0 top-1/4 w-96 h-96 bg-accent-500/5 blur-[128px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Built for every stakeholder</h2>

        {/* Persona Selector */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {siteContent.personas.map((persona) => {
             const Icon = icons[persona.id as keyof typeof icons];
             const isSelected = selectedPersona.id === persona.id;
             return (
              <button
                key={persona.id}
                onClick={() => setSelectedPersona(persona)}
                className={`p-6 rounded-xl border text-left transition-all duration-300 ${
                  isSelected 
                    ? "bg-slate-800 border-accent-500/50 shadow-lg shadow-black/40 scale-[1.02]" 
                    : "bg-slate-900/50 border-slate-800 hover:bg-slate-800 hover:border-slate-700"
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${
                  isSelected ? "bg-accent-500 text-white" : "bg-slate-800 text-slate-400"
                }`}>
                  <Icon size={20} />
                </div>
                <h3 className={`font-bold mb-1 ${isSelected ? "text-white" : "text-slate-300"}`}>{persona.title}</h3>
                <p className="text-xs text-accent-400 font-mono mb-2 uppercase">{persona.role}</p>
                <p className="text-sm text-slate-400">{persona.desc}</p>
              </button>
             );
          })}
        </div>

        {/* Use Cases Grid */}
        <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-8 sm:p-12">
            <h3 className="text-xl font-semibold text-white mb-8 border-b border-slate-800 pb-4">
                Supported Use Cases
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
                {siteContent.useCases.map((useCase, i) => (
                    <div key={i} className="flex gap-3">
                        <span className="text-primary-500 font-mono text-sm font-bold">0{i + 1}</span>
                        <p className="text-sm text-slate-300">{useCase}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}