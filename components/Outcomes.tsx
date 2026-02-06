"use client";

import { siteContent } from "@/lib/content";
import * as Icons from "lucide-react";
import { LucideIcon } from "lucide-react";

export default function Outcomes() {
  return (
    <section id="outcomes" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Business Outcomes</h2>
          <p className="text-slate-400">Why enterprises choose DataSpaces.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 gap-6">
          {siteContent.outcomes.map((outcome, i) => {
            // Dynamic icon mapping
            const IconComponent = (Icons[outcome.icon as keyof typeof Icons] || Icons.HelpCircle) as LucideIcon;
            
            // Layout logic: Make first item span 2 rows on large screens for visual interest
            const isLarge = i === 0;

            return (
              <div 
                key={i} 
                className={`glass-panel rounded-2xl p-8 hover:bg-slate-800/40 transition-colors group ${
                    isLarge ? "lg:row-span-2 lg:bg-gradient-to-br lg:from-slate-900 lg:to-slate-800" : ""
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${
                    isLarge ? "bg-primary-600 text-white" : "bg-slate-800 text-primary-400"
                }`}>
                  <IconComponent size={24} />
                </div>
                <h3 className={`font-bold mb-3 ${isLarge ? "text-2xl text-white" : "text-xl text-slate-100"}`}>
                    {outcome.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                    {outcome.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}