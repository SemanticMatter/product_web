"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/lib/content";
import { ArrowRight, ChevronRight, Layers } from "lucide-react";

export default function Hero() {
  return (
    <section id="overview" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-medium text-primary-400 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            Containerized Service Stack v1.0
          </motion.div>

          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white mb-6"
          >
            Make data <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">discoverable</span>, <br className="hidden sm:block" /> governed, and AI-ready.
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            {siteContent.hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <button className="w-full sm:w-auto px-8 py-3.5 bg-primary-600 hover:bg-primary-500 text-white rounded-lg font-semibold transition-all shadow-lg shadow-primary-500/25 flex items-center justify-center gap-2 group">
              Request a Demo
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a href="#architecture" className="w-full sm:w-auto px-8 py-3.5 glass-panel hover:bg-white/5 text-slate-200 rounded-lg font-semibold transition-all flex items-center justify-center gap-2">
              View Architecture
              <Layers size={18} />
            </a>
          </motion.div>

          {/* Value Chips */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap justify-center gap-3 sm:gap-6"
          >
            {siteContent.hero.chips.map((chip, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-slate-400">
                <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                   <ChevronRight size={12} className="text-accent-400" />
                </div>
                {chip}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}