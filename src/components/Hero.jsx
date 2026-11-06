import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { 
  ArrowRight, 
  Folder, 
  Sparkles, 
  Star, 
  CheckCircle2, 
  Lock, 
  Play, 
  Share2, 
  TrendingUp 
} from 'lucide-react';

export default function Hero() {
  const { currentUser } = useAuth();

  return (
    <section className="relative overflow-hidden pt-12 pb-20 bg-gradient-to-b from-blue-50/40 via-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Tag / Pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 border border-blue-200/60 shadow-xs hover:border-blue-300 transition-colors cursor-default">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            <span className="text-xs sm:text-sm font-medium text-slate-700">
              Specially tuned for Junior &amp; Early-Career Developers
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto mb-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0f172a] tracking-tight leading-tight sm:leading-tight">
            Turn Your GitHub Commits into a{' '}
            <span className="relative inline-block text-[#0f172a]">
              Job–Winning Developer Portfolio
              {/* Highlight Underline Accent from Figma */}
              <svg 
                className="absolute -bottom-2 left-0 w-full h-3 text-amber-400" 
                viewBox="0 0 300 12" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path 
                  d="M2.5 8.5C75.5 2.5 224.5 2 297.5 8" 
                  stroke="currentColor" 
                  strokeWidth="5" 
                  strokeLinecap="round" 
                />
              </svg>
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <div className="text-center max-w-2xl sm:max-w-3xl mx-auto mb-10">
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            PortfolioGenie scans your repositories, decodes complex pull requests, and crafts impact-driven project case studies, SEO-ready bios, and recruiter-ready portfolios in 60 seconds.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          {/* Connect GitHub Free Button */}
          <Link 
            to={currentUser ? "/profile" : "/signup"}
            className="w-full sm:w-auto px-7 py-3.5 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm sm:text-base rounded-xl shadow-sm hover:shadow transition flex items-center justify-center gap-2.5 cursor-pointer"
          >
            {/* GitHub SVG Icon */}
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
            <span>{currentUser ? "Go to Dashboard" : "Connect GitHub Free"}</span>
          </Link>

          {/* Explore Live Demo Button */}
          <Link 
            to="/portfolio/alex-chen"
            className="w-full sm:w-auto px-7 py-3.5 bg-[#EEF2F6] hover:bg-slate-200/80 text-slate-800 font-bold text-sm sm:text-base rounded-xl transition flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <span className="w-5 h-5 rounded-full border-2 border-slate-700 flex items-center justify-center">
              <Play className="w-2.5 h-2.5 fill-slate-700 ml-0.5 text-slate-700" />
            </span>
            <span>Explore Live Demo</span>
          </Link>
        </div>

        {/* Social Proof Stats */}
        <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-4 text-xs sm:text-sm text-slate-500 font-medium mb-14">
          <div className="flex items-center gap-1.5">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>12,000+ junior devs hired</span>
          </div>
          <span className="text-slate-300">•</span>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-slate-600" />
            <span>4.9/5 from bootcamp grads</span>
          </div>
          <span className="text-slate-300">•</span>
          <div className="flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-amber-500" />
            <span>No credit card required</span>
          </div>
        </div>

        {/* Product / Interactive Pipeline Preview Card */}
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-200/80 overflow-hidden">
          
          {/* Card Header (Window Header) */}
          <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-white">
            <div className="flex items-center gap-3">
              {/* Mac-style traffic lights */}
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-400 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-400 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block"></span>
              </div>
              <span className="font-mono text-xs sm:text-sm text-slate-600 font-semibold pl-2">
                pipeline: repo-parser-v2.1 --analyze
              </span>
            </div>

            {/* AI Active Badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-blue-900 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              <span>AI Active</span>
            </div>
          </div>

          {/* Card Body (Two Columns + AI Center Badge) */}
          <div className="p-6 sm:p-8 bg-slate-50/40">
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              
              {/* Left Panel: Raw GitHub Commit / Input */}
              <div className="bg-[#f8fafc] border border-slate-200/80 rounded-xl p-5 shadow-xs flex flex-col justify-between h-full">
                <div>
                  {/* Repo title */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Folder className="w-4 h-4 text-slate-700" />
                      <span className="text-sm font-bold text-slate-900 font-mono">
                        cloud-sync-engine
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-white text-slate-600 border border-slate-200">
                      Public
                    </span>
                  </div>

                  {/* Dark Terminal Box */}
                  <div className="bg-[#0b1329] rounded-lg p-3 text-xs font-mono text-slate-300 mb-4 shadow-inner space-y-1">
                    <p className="text-indigo-300">
                      commit e84fa10 <span className="text-slate-400">(HEAD -&gt; main)</span>
                    </p>
                    <p className="text-slate-400">
                      Author: alex-chen &lt;alex@dev.io&gt;
                    </p>
                    <p className="text-white font-medium">
                      "Fixed cache bug and rewrote chunking"
                    </p>
                    <p className="pt-1 text-[11px]">
                      <span className="text-emerald-400 font-semibold">+342 lines</span>{' '}
                      <span className="text-slate-500">/</span>{' '}
                      <span className="text-rose-400 font-semibold">-118 lines</span>{' '}
                      <span className="text-slate-400">in 14 files</span>
                    </p>
                  </div>

                  {/* Raw README Excerpt */}
                  <div className="space-y-1.5 mb-4">
                    <span className="text-[11px] font-medium text-slate-500 block">
                      Raw README Excerpt:
                    </span>
                    <div className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-600 leading-relaxed italic">
                      "This project syncs S3 files with local FS using websockets. Run npm install then npm start to test it."
                    </div>
                  </div>
                </div>

                {/* Language Badges */}
                <div className="flex items-center gap-2 pt-1">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-blue-50/80 border border-blue-200/50 text-[11px] font-medium text-slate-700">
                    <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                    <span>JavaScript 89.2%</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-blue-50/80 border border-blue-200/50 text-[11px] font-medium text-slate-700">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    <span>Docker 10.8%</span>
                  </div>
                </div>
              </div>

              {/* Floating AI Synthesis Badge (Desktop center, mobile inline) */}
              <div className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 flex flex-col items-center justify-center z-10 my-2 lg:my-0">
                <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-500 to-amber-400 text-slate-950 flex items-center justify-center shadow-lg shadow-amber-500/25 border-2 border-white">
                  <Sparkles className="w-5 h-5 fill-slate-950" />
                </div>
                <div className="text-center mt-1.5 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-full border border-slate-100">
                  <span className="block text-[11px] font-bold text-slate-800 leading-tight">
                    AI Synthesis
                  </span>
                  <span className="block text-[10px] font-bold text-amber-600 leading-tight">
                    0.42s latency
                  </span>
                </div>
              </div>

              {/* Right Panel: Polished STAR Case Study / Output */}
              <div className="bg-gradient-to-br from-blue-50/60 to-white border border-blue-100 rounded-xl p-5 shadow-xs flex flex-col justify-between h-full">
                <div>
                  {/* Status Badges */}
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      STAR Case Study Ready
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                      340+ stars
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                      +45% test cov
                    </span>
                  </div>

                  {/* Project Case Study Title */}
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-2">
                    Distributed Resilient Cloud File Synchronization Service
                  </h3>

                  {/* Project Summary */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    Architected an event-driven delta sync mechanism handling 10k concurrent streams with auto-recovery logic and sub-50ms message propagation.
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {['TypeScript', 'PostgreSQL', 'WebSockets', 'Jest 94%'].map((tag) => (
                      <span 
                        key={tag} 
                        className="px-2.5 py-1 rounded bg-white text-slate-700 text-xs font-medium border border-slate-200 shadow-2xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Metric Improvement Highlight */}
                <div className="bg-white border border-blue-100/90 rounded-lg p-2.5 flex items-center justify-between text-xs text-slate-700 shadow-2xs">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    <span className="font-semibold text-slate-800 text-[11px] sm:text-xs">
                      Latency reduced by 64% via chunk deduplication
                    </span>
                  </div>
                  <Share2 className="w-3.5 h-3.5 text-slate-400 hover:text-slate-600 cursor-pointer" />
                </div>
              </div>

            </div>
          </div>

          {/* Card Bottom Footer */}
          <div className="px-6 py-3.5 bg-slate-50/80 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-slate-500" />
              <span>Auto-generates README architecture flows into interactive portfolio diagrams</span>
            </div>
            <Link 
              to="/templates" 
              className="font-semibold text-slate-800 hover:text-blue-600 flex items-center gap-1 transition-colors"
            >
              <span>Preview Portfolio Theme</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
