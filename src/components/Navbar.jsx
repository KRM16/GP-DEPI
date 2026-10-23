import React from 'react';
import { Code2 } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="w-full bg-white border-b border-slate-100 sticky top-0 z-50">
      {/* Top subtle blue line from Figma */}
      <div className="h-1 bg-blue-600 w-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-9 h-9 rounded-lg bg-[#0f172a] flex items-center justify-center shadow-sm">
              <span className="text-white font-black text-sm tracking-tighter">
                P<span className="text-amber-400">G</span>
              </span>
            </div>
            <span className="text-lg font-bold tracking-tight text-[#0f172a]">
              Portfolio<span className="text-amber-500">Genie</span>
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a 
              href="#features" 
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Features
            </a>
            <a 
              href="#how-it-works" 
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              How It Works
            </a>
            <a 
              href="#templates" 
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Templates
            </a>
            <a 
              href="#pricing" 
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Pricing
            </a>
          </nav>

          {/* Sign In CTA Button */}
          <div className="flex items-center">
            <button className="bg-[#0f172a] hover:bg-slate-800 text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm transition-all cursor-pointer">
              <Code2 className="w-4 h-4 text-amber-400" />
              <span>Sign In</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
