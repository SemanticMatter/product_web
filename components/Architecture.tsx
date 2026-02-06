"use client";

import { siteContent } from "@/lib/content";
import { motion } from "framer-motion";

export default function Architecture() {
  return (
    <section id="architecture" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Architecture & Services</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A modular, containerized stack running on Docker Compose.
          </p>
        </div>

        {/* Diagram Container */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-2 sm:p-4 mb-16 overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10 opacity-50 pointer-events-none" />

          <div className="relative aspect-[16/9] w-full bg-slate-950 rounded-xl border border-slate-800/50 flex items-center justify-center overflow-hidden">
            <img
              src="/assets/dataspace_services.png"
              alt="DataSpaces Architecture"
              className="h-full w-full object-contain"
              loading="eager"
            />
          </div>
          <div className="text-center mt-4 text-xs text-slate-500 font-mono">
            Figure 1: DataSpaces Containerized Service Stack
          </div>
        </div>

        {/* Simplified Flow */}
        <div className="grid md:grid-cols-5 gap-4 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-6 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-slate-800 via-primary-900 to-slate-800 -z-10" />

            {siteContent.architecture.steps.map((step, i) => (
                <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col items-center text-center p-4"
                >
                    <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-700 text-primary-400 flex items-center justify-center font-bold text-lg mb-4 relative z-10 shadow-xl shadow-black">
                        {step.id}
                    </div>
                    <h3 className="text-white font-medium mb-2">{step.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                </motion.div>
            ))}
        </div>

        <div className="mt-12 text-center">
            <span className="inline-block px-4 py-2 rounded-full bg-slate-800/50 text-slate-400 text-xs border border-slate-700">
                Deployment Model: Docker Compose • Persistent Volumes • Service Health Checks
            </span>
        </div>
      </div>
    </section>
  );
}
