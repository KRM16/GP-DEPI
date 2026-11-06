import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import { 
  Check, 
  Sparkles, 
  HelpCircle, 
  ShieldCheck, 
  Zap, 
  ArrowRight,
  ChevronDown,
  Star
} from 'lucide-react';
import { useAuth } from '../AuthContext';

const FAQS = [
  {
    q: 'Can I use PortfolioGenie completely free?',
    a: 'Yes! The Free Developer tier includes 3 showcase projects, automatic GitHub synchronization, STAR methodology synthesis, and a free portfoliogenie.dev subdomain forever without entering a credit card.'
  },
  {
    q: 'Does PortfolioGenie need access to my private code repositories?',
    a: 'No. By default, PortfolioGenie requests read-only access to your public repositories. If you choose to connect private repositories on Pro, our analyzer only reads metadata, file structures, and commits — your proprietary source code is never stored or used for model training.'
  },
  {
    q: 'Can I connect my own custom domain (.dev, .io, .com)?',
    a: 'Yes! Pro and Team tier users can connect any custom domain with automated SSL certificates in under two minutes with simple CNAME configuration.'
  },
  {
    q: 'Can I cancel or switch my plan at any time?',
    a: 'Absolutely. You can upgrade, downgrade, or cancel your subscription at any time directly from your developer profile settings with zero lock-in or cancellation fees.'
  },
  {
    q: 'Do you offer student or bootcamp graduate discounts?',
    a: 'Yes! We offer a 50% educational discount for active bootcamp students and college graduates. Contact our support team with your student email or bootcamp verification.'
  }
];

export default function PricingPage() {
  const [annualBilling, setAnnualBilling] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);
  const { currentUser } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Header Hero Section */}
        <section className="bg-gradient-to-b from-white via-blue-50/20 to-slate-50 pt-12 pb-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/60">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-900 text-xs font-semibold mb-4">
              <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Investment in Your Next 6-Figure Tech Role</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-[#0f172a] tracking-tight leading-tight">
              Predictable, Transparent Pricing For Ambitious Developers
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
              Choose the right plan to showcase your engineering abilities, bypass generic applicant filtering, and start booking interviews.
            </p>

            {/* Billing Toggle (Monthly / Annual) */}
            <div className="mt-8 inline-flex items-center gap-3 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs">
              <button
                type="button"
                onClick={() => setAnnualBilling(false)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  !annualBilling ? 'bg-[#0f172a] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setAnnualBilling(true)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  annualBilling ? 'bg-[#0f172a] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Annual Billing</span>
                <span className="bg-amber-400 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  SAVE 25%
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Pricing Cards Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            
            {/* Free Developer Plan */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                  STARTER
                </span>
                <h3 className="text-2xl font-black text-[#0f172a] mt-1">Free Developer</h3>
                <p className="text-xs text-slate-500 mt-2">
                  Perfect for juniors building their first 3 high-impact project case studies.
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-black text-[#0f172a]">$0</span>
                  <span className="text-slate-500 text-sm font-medium">/ forever</span>
                </div>

                <div className="mt-8 space-y-3.5">
                  <p className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                    Included Features:
                  </p>
                  {[
                    '3 active showcase projects',
                    'Automated public GitHub repo sync',
                    'STAR format project narrative builder',
                    'portfoliogenie.dev/username subdomain',
                    'Responsive mobile + desktop layouts',
                    'Standard community Discord support'
                  ].map((feat) => (
                    <div key={feat} className="flex items-center gap-2.5 text-xs text-slate-600">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <Link
                  to={currentUser ? "/profile" : "/signup"}
                  className="w-full block py-3.5 px-4 rounded-xl text-center bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm transition cursor-pointer"
                >
                  {currentUser ? 'Current Free Tier' : 'Get Started Free'}
                </Link>
                <p className="text-[11px] text-center text-slate-400 mt-2 font-mono">
                  No credit card required
                </p>
              </div>
            </div>

            {/* Pro Engineer Plan (Featured) */}
            <div className="bg-gradient-to-b from-white via-white to-blue-50/20 rounded-3xl border-2 border-amber-400 p-8 shadow-xl flex flex-col justify-between relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-950 text-xs font-bold px-4 py-1 rounded-full shadow-sm flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>MOST POPULAR FOR JOB SEEKERS</span>
              </div>

              <div>
                <span className="text-xs font-mono font-bold text-amber-700 uppercase tracking-wider">
                  CAREER ACCELERATOR
                </span>
                <h3 className="text-2xl font-black text-[#0f172a] mt-1">Pro Engineer</h3>
                <p className="text-xs text-slate-500 mt-2">
                  For active job applicants who want to stand out with architecture diagrams & diffs.
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-black text-[#0f172a]">
                    ${annualBilling ? '9' : '12'}
                  </span>
                  <span className="text-slate-500 text-sm font-medium">/ month</span>
                </div>
                {annualBilling && (
                  <p className="text-[11px] text-emerald-600 font-semibold mt-1">
                    Billed annually ($108/year) — Save $36
                  </p>
                )}

                <div className="mt-8 space-y-3.5">
                  <p className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                    Everything in Free, plus:
                  </p>
                  {[
                    'Unlimited showcase projects',
                    'Deep PR, commit diff & code chunk analysis',
                    'AI system architecture flow diagrams',
                    'Custom domain setup (yourname.dev)',
                    'ATS resume keyword optimization & bio generator',
                    'Recruiter analytics (who viewed your case studies)',
                    'Priority 1-on-1 portfolio review'
                  ].map((feat) => (
                    <div key={feat} className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                      <div className="w-4 h-4 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-amber-700" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <Link
                  to={currentUser ? "/profile" : "/signup"}
                  className="w-full block py-3.5 px-4 rounded-xl text-center bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs sm:text-sm shadow-md transition cursor-pointer"
                >
                  Start 7-Day Free Trial
                </Link>
                <p className="text-[11px] text-center text-slate-500 mt-2 font-mono">
                  Cancel anytime in 1 click
                </p>
              </div>
            </div>

            {/* Bootcamp & Teams Plan */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                  TEAMS & BOOTCAMPS
                </span>
                <h3 className="text-2xl font-black text-[#0f172a] mt-1">Cohort & Partners</h3>
                <p className="text-xs text-slate-500 mt-2">
                  For bootcamps, universities, and code academies preparing students for hiring.
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-black text-[#0f172a]">
                    ${annualBilling ? '39' : '49'}
                  </span>
                  <span className="text-slate-500 text-sm font-medium">/ month</span>
                </div>
                {annualBilling && (
                  <p className="text-[11px] text-emerald-600 font-semibold mt-1">
                    Billed annually ($468/year)
                  </p>
                )}

                <div className="mt-8 space-y-3.5">
                  <p className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                    Everything in Pro, plus:
                  </p>
                  {[
                    'Up to 15 student portfolios included',
                    'Central cohort management & review dashboard',
                    'Custom academy badge & alumni directory',
                    'Direct hiring partner network placement',
                    'Custom domain sub-paths for graduates',
                    'Dedicated Zoom onboarding & workshop'
                  ].map((feat) => (
                    <div key={feat} className="flex items-center gap-2.5 text-xs text-slate-600">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <a
                  href="mailto:support@portfoliogenie.dev?subject=Bootcamp%20Cohort%20Inquiry"
                  className="w-full block py-3.5 px-4 rounded-xl text-center bg-[#0f172a] hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition cursor-pointer"
                >
                  Contact For Cohorts
                </a>
                <p className="text-[11px] text-center text-slate-400 mt-2 font-mono">
                  Custom volume billing available
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Trust & Guarantee Banner */}
        <section className="max-w-4xl mx-auto px-4 py-16">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 shadow-xs">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-8 h-8 text-amber-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                100% Risk-Free 14-Day Money-Back Guarantee
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                If PortfolioGenie doesn’t noticeably improve your portfolio quality, interview response rates, and code presentation, simply email us within 14 days for a full refund. No questions asked.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="max-w-3xl mx-auto px-4 pb-20">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Everything you need to know about PortfolioGenie billing and privacy.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div 
                key={faq.q}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-slate-900 hover:text-blue-600 transition cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${openFaq === index ? 'rotate-180 text-blue-600' : ''}`} />
                </button>
                {openFaq === index && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-50 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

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
            <Link to="/templates" className="hover:text-[#131D45]">Templates</Link>
            <Link to="/pricing" className="hover:text-[#131D45] font-semibold">Pricing</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
