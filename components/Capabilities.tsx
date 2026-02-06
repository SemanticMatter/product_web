"use client";

import { useState } from "react";
import { siteContent } from "@/lib/content";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

export default function Capabilities() {
  const [activeTab, setActiveTab] = useState(siteContent.capabilities.tabs[0].id);

  return (
    <section id="capabilities" className="py-24 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Core Capabilities</h2>
          <p className="text-slate-400">Everything you need to build a mature data ecosystem.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Tabs Navigation */}
          <div className="lg:w-1/3 flex flex-col gap-2">
            {siteContent.capabilities.tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-left px-6 py-4 rounded-xl transition-all duration-300 border ${
                  activeTab === tab.id
                    ? "bg-slate-800 border-primary-500/50 text-white shadow-lg shadow-black/20"
                    : "border-transparent text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                }`}
              >
                <div className="font-semibold text-lg">{tab.label}</div>
                {activeTab === tab.id && (
                  <div className="text-xs text-primary-400 mt-1">Target: {tab.audience}</div>
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="lg:w-2/3">
            <AnimatePresence mode="wait">
              {siteContent.capabilities.tabs.map((tab) => (
                tab.id === activeTab && (
                  <motion.div
                    key={tab.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="glass-panel p-8 rounded-2xl h-full border-t-4 border-t-primary-500"
                  >
                    <h3 className="text-2xl font-bold text-white mb-6">{tab.label}</h3>
                    <ul className="grid gap-4">
                      {tab.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-4">
                          <div className="mt-1 w-6 h-6 rounded-full bg-primary-500/10 flex items-center justify-center shrink-0">
                            <Check size={14} className="text-primary-400" />
                          </div>
                          <span className="text-slate-300 leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}