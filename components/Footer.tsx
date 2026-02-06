"use client";

import { Box, Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Box className="text-primary-500 w-6 h-6" />
              <span className="font-bold text-white text-lg">DataSpaces</span>
            </div>
            <p className="text-slate-500 text-sm mb-4">
              Make your data ecosystem discoverable, governed, and AI-ready.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Twitter size={18} /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Github size={18} /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Linkedin size={18} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-primary-400">Overview</a></li>
              <li><a href="#" className="hover:text-primary-400">Architecture</a></li>
              <li><a href="#" className="hover:text-primary-400">Pricing</a></li>
              <li><a href="#" className="hover:text-primary-400">Releases</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-primary-400">Documentation</a></li>
              <li><a href="#" className="hover:text-primary-400">API Reference</a></li>
              <li><a href="#" className="hover:text-primary-400">Community</a></li>
              <li><a href="#" className="hover:text-primary-400">Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-primary-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-400">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-400">Security</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600">
          <p>© {new Date().getFullYear()} DataSpaces. All rights reserved.</p>
          <p>Designed for the modern data stack.</p>
        </div>
      </div>
    </footer>
  );
}