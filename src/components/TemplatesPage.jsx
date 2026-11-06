import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import { 
  Sparkles, 
  ExternalLink, 
  Check, 
  Terminal, 
  Layers, 
  Cpu, 
  Palette, 
  Server, 
  Star, 
  Eye, 
  X,
  ArrowRight,
  Code2
} from 'lucide-react';
import { useAuth } from '../AuthContext';

const TEMPLATES = [
  {
    id: 'bento-architect',
    title: 'The Senior Architect',
    category: 'Full-Stack',
    badge: 'Recruiter Favorite',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    description: 'Bento-grid layout highlighting distributed system design, STAR impact metrics, and auto-generated database schemas.',
    tags: ['Next.js', 'PostgreSQL', 'System Design', 'Docker'],
    accentColor: 'from-blue-600 to-indigo-700',
    previewUrl: '#',
    rating: '4.95',
    uses: '4,280+',
    featured: true
  },
  {
    id: 'terminal-neo',
    title: 'Terminal Neo CLI',
    category: 'Backend',
    badge: 'Popular for DevOps',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    description: 'Interactive Unix terminal portfolio. Allows recruiters to run custom CLI commands, inspect curl responses, and view git logs.',
    tags: ['Go', 'Kubernetes', 'gRPC', 'Linux CLI'],
    accentColor: 'from-slate-900 to-emerald-950',
    previewUrl: '#',
    rating: '4.91',
    uses: '3,150+'
  },
  {
    id: 'modern-minimalist',
    title: 'Clean Minimalist',
    category: 'Frontend',
    badge: 'High Conversion',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    description: 'Typography-led, distraction-free portfolio focused on pull request diffs, code readability, and 100/100 Lighthouse performance.',
    tags: ['React', 'Tailwind CSS', 'TypeScript', 'Framer Motion'],
    accentColor: 'from-slate-800 to-slate-900',
    previewUrl: '#',
    rating: '4.88',
    uses: '5,100+'
  },
  {
    id: 'ai-engineer',
    title: 'AI & ML Pipeline Specialist',
    category: 'AI / ML',
    badge: 'Trending 2025',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    description: 'Designed for Machine Learning engineers. Highlights model latency benchmarks, training loss graphs, and Hugging Face spaces.',
    tags: ['PyTorch', 'FastAPI', 'LangChain', 'CUDA'],
    accentColor: 'from-purple-700 to-indigo-900',
    previewUrl: '#',
    rating: '4.97',
    uses: '1,890+'
  },
  {
    id: 'mobile-craft',
    title: 'Mobile App Showcase',
    category: 'Mobile',
    badge: 'iOS & Android',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    description: 'Device mockups with interactive video previews, App Store / Play Store rating sync, and cross-platform architecture breakdowns.',
    tags: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
    accentColor: 'from-rose-600 to-pink-700',
    previewUrl: '#',
    rating: '4.85',
    uses: '2,040+'
  },
  {
    id: 'product-engineer',
    title: 'Product & SaaS Engineer',
    category: 'Full-Stack',
    badge: 'Junior Friendly',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    description: 'Translates technical code into real business value, demonstrating user retention impact, feature roadmaps, and full-stack execution.',
    tags: ['React', 'Node.js', 'Stripe API', 'Supabase'],
    accentColor: 'from-amber-600 to-orange-700',
    previewUrl: '#',
    rating: '4.92',
    uses: '3,870+'
  }
];

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Full-Stack', 'Mobile', 'AI / ML'];

export default function TemplatesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePreview, setActivePreview] = useState(null);
  const { currentUser } = useAuth();

  const filteredTemplates = selectedCategory === 'All'
    ? TEMPLATES
    : TEMPLATES.filter((t) => t.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Header Hero Section */}
        <section className="bg-gradient-to-b from-white via-blue-50/30 to-slate-50 border-b border-slate-200/60 pt-12 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Tested & Approved by 400+ Engineering Directors</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-[#0f172a] tracking-tight leading-tight">
              Recruiter-Ready Developer Portfolio Templates
            </h1>
            
            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
              Every template is structured to highlight real engineering depth: STAR methodology case studies, architectural flows, and pull request impact metrics.
            </p>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-[#0f172a] text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Templates Grid Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTemplates.map((template) => (
              <div 
                key={template.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden group"
              >
                {/* Visual Header / Mockup Banner */}
                <div className={`h-48 bg-gradient-to-br ${template.accentColor} p-6 relative overflow-hidden flex flex-col justify-between text-white`}>
                  <div className="flex items-center justify-between z-10">
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border bg-white/95 ${template.badgeColor}`}>
                      {template.badge}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-medium bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-md">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      {template.rating}
                    </span>
                  </div>

                  {/* Mock Wireframe preview illustration */}
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20 shadow-inner z-10 transform group-hover:scale-[1.02] transition-transform">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-400"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                      <span className="text-[10px] font-mono text-white/80 ml-2">portfoliogenie.dev/demo</span>
                    </div>
                    <div className="h-3 bg-white/30 rounded w-2/3 mb-1.5"></div>
                    <div className="h-2 bg-white/20 rounded w-full mb-1"></div>
                    <div className="h-2 bg-white/20 rounded w-4/5"></div>
                  </div>

                  {/* Decorative blur ball */}
                  <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-amber-400/20 blur-xl"></div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 font-mono mb-2">
                      <span>{template.category}</span>
                      <span>{template.uses} developers using this</span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {template.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {template.description}
                    </p>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {template.tags.map((tag) => (
                        <span 
                          key={tag}
                          className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-medium font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                    <Link
                      to={currentUser ? "/profile" : "/signup"}
                      className="flex-1 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl text-center shadow-xs transition cursor-pointer"
                    >
                      Use Template
                    </Link>
                    <button
                      type="button"
                      onClick={() => setActivePreview(template)}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-slate-500" />
                      <span>Preview</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Call to Action */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-[#0f172a] rounded-3xl p-8 sm:p-12 text-center text-white relative overflow-hidden shadow-xl">
            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="text-amber-400 font-mono text-xs uppercase tracking-wider font-semibold">
                Instant Automatic Setup
              </span>
              <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight">
                Any template automatically populates with your GitHub repos
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300">
                You never start from scratch. PortfolioGenie reads your commits, tags, and languages, and fills your chosen template in under 60 seconds.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                <Link
                  to={currentUser ? "/profile" : "/signup"}
                  className="px-6 py-3.5 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm rounded-xl transition shadow-md"
                >
                  Connect GitHub &amp; Pick Template
                </Link>
                <Link
                  to="/#features"
                  className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm rounded-xl transition"
                >
                  Explore Features
                </Link>
              </div>
            </div>
            
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
          </div>
        </section>
      </main>

      {/* Preview Modal */}
      {activePreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActivePreview(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${activePreview.badgeColor}`}>
                {activePreview.badge}
              </span>
              <span className="text-xs text-slate-500 font-mono">Category: {activePreview.category}</span>
            </div>

            <h2 className="text-2xl font-bold text-slate-900">{activePreview.title}</h2>
            <p className="mt-2 text-slate-600 text-sm leading-relaxed">{activePreview.description}</p>

            {/* Visual Simulated Mockup */}
            <div className="mt-6 border border-slate-200 rounded-xl overflow-hidden shadow-inner bg-slate-900 text-white p-6 font-mono text-xs">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                  <span className="text-slate-400 ml-2">portfolio-preview.dev</span>
                </div>
                <span className="text-emerald-400">● 100% Recruiter-Score</span>
              </div>

              <div className="py-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-400 text-slate-900 font-black flex items-center justify-center text-base">
                    DEV
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white font-sans">Alex Chen — Software Engineer</h4>
                    <p className="text-slate-400 font-sans text-xs">Full-stack &amp; Distributed Systems</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700">
                    <span className="text-slate-400 text-[11px] block">Showcase Project:</span>
                    <span className="text-amber-400 font-bold text-sm block">cloud-sync-engine</span>
                    <span className="text-slate-300 text-[11px] block mt-1">STAR: Reduced websocket sync latency by 64%</span>
                  </div>
                  <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700">
                    <span className="text-slate-400 text-[11px] block">GitHub Activity:</span>
                    <span className="text-emerald-400 font-bold text-sm block">840+ Commits (2025)</span>
                    <span className="text-slate-300 text-[11px] block mt-1">Top languages: TS, Go, PostgreSQL</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Responsive on Desktop, Tablet &amp; Mobile</span>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setActivePreview(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold"
                >
                  Close
                </button>
                <Link
                  to={currentUser ? "/profile" : "/signup"}
                  className="px-5 py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-xs"
                >
                  Apply This Template →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#F0F3FF] px-5 py-6 sm:px-8 border-t border-slate-200/60">
        <div className="mx-auto flex max-w-[1216px] flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[14px] text-[#815600] shadow-xs">
              ✦
            </span>
            <span className="text-[13px] font-semibold text-[#131D45]">
              PortfolioGenie
            </span>
            <span className="text-[10px] text-[#45464E]">
              © 2025 PortfolioGenie Inc. For engineers building their legacy.
            </span>
          </div>

          <nav className="flex gap-5 text-[10px] text-[#45464E]">
            <Link to="/#features" className="hover:text-[#131D45]">Features</Link>
            <Link to="/#how-it-works" className="hover:text-[#131D45]">How It Works</Link>
            <Link to="/templates" className="hover:text-[#131D45] font-semibold">Templates</Link>
            <Link to="/pricing" className="hover:text-[#131D45]">Pricing</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
