"use client";

import { siteContent } from "@/lib/content";
import { ShieldCheck, AlertCircle } from "lucide-react";

export default function SecurityTrust() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Left: What is included */}
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <ShieldCheck className="text-emerald-400 w-8 h-8" />
                    <h2 className="text-3xl font-bold text-white">Security & Trust</h2>
                </div>
                <p className="text-slate-400 mb-8">
                    DataSpaces implements industry-standard identity and access protocols to ensure your data ecosystem remains secure and governed.
                </p>
                <ul className="space-y-4">
                    {siteContent.security.included.map((item, i) => (
                        <li key={i} className="glass-panel p-4 rounded-lg flex items-start gap-4 border-l-4 border-l-emerald-500">
                            <span className="text-emerald-500 font-bold text-sm">✓</span>
                            <span className="text-slate-200 text-sm">{item}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right: Transparency/Constraints */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <AlertCircle className="text-amber-500 w-5 h-5" />
                    Operational Transparency
                </h3>
                <p className="text-sm text-slate-400 mb-6">
                    The following areas are configurable but require implementation decisions during production deployment:
                </p>
                <div className="space-y-3">
                    {siteContent.security.notSpecified.map((item, i) => (
                         <div key={i} className="flex gap-3 text-sm text-slate-500">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-700 mt-2 shrink-0" />
                            {item}
                         </div>
                    ))}
                </div>
                
                <div className="mt-8 pt-6 border-t border-slate-800">
                     <p className="text-xs text-slate-600">
                        * DataSpaces is provided as a containerized stack. Production hardening (certs, encryption at rest) is the responsibility of the deployment team.
                     </p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}