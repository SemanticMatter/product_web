"use client";

import { useState } from "react";
import { siteContent } from "@/lib/content";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-slate-900/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          {siteContent.faq.map((item, i) => (
            <div key={i} className="border border-slate-800 rounded-xl bg-slate-900/50 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-800/50 transition-colors"
              >
                <span className="font-medium text-slate-200 pr-8">{item.q}</span>
                <ChevronDown 
                    className={`text-slate-500 transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="p-6 pt-0 text-slate-400 text-sm leading-relaxed border-t border-slate-800/50 mt-2">
                            {item.a}
                        </div>
                    </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Roadmap Clarity */}
        <div className="mt-16 pt-8 border-t border-slate-800 text-center">
            <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-4">Roadmap & Open Questions</h4>
            <div className="flex flex-wrap justify-center gap-3">
                {siteContent.openQuestions.map((q, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-900 border border-slate-800 rounded text-xs text-slate-500">
                        {q}
                    </span>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}