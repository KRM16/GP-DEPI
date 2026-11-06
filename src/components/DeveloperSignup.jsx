import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const roles = ['Frontend', 'Backend', 'Full-Stack', 'Mobile', 'DevOps', 'AI / ML'];

export default function DeveloperSignup() {
  const [role, setRole] = useState('Frontend');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [junior, setJunior] = useState(true);
  const [agreed, setAgreed] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { currentUser, signup, loginWithGithub } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate('/profile');
    }
  }, [currentUser, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) {
      setError('Please agree to the Terms of Service and Privacy Policy.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await signup(email, password, name);
      navigate("/");
    } catch (err) {
      setError('Failed to create account. Email might be already in use.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGithub = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGithub();
      navigate("/");
    } catch (err) {
      setError('Failed to sign in with GitHub.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-['Plus_Jakarta_Sans',sans-serif] bg-slate-50 text-[#111827] min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-6 lg:px-16 py-5">
        <Link to="/" className="flex items-center gap-2 font-semibold text-lg">
          <span className="w-8 h-8 rounded-lg bg-[#111827] text-[#f2a516] grid place-items-center text-sm">✦</span>
          PortfolioGenie
        </Link>
        <nav className="flex gap-6 text-sm text-slate-500">
          <Link to="/" className="hover:text-[#111827] transition-colors">Back to Home</Link>
          <a href="#" className="hover:text-[#111827] transition-colors">Need help?</a>
        </nav>
      </header>

      <main className="flex-1 px-6 lg:px-16 py-8 grid lg:grid-cols-[1fr_1.7fr_1.1fr] gap-8 items-center max-w-[1400px] mx-auto w-full">
        <aside className="space-y-6 order-2 lg:order-1">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center gap-2">
              <span className="text-[#f2a516] tracking-widest">★★★★★</span>
              <span className="font-semibold">4.9/5</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold leading-snug">Vetted by 12,000+ Engineers</h3>
            <p className="mt-1 text-sm text-slate-400">From junior bootcamps to senior staff engineers at top tech hubs.</p>
            <div className="flex items-center mt-4">
              <span className="w-9 h-9 rounded-full bg-slate-400 border-2 border-white"></span>
              <span className="w-9 h-9 rounded-full bg-slate-600 border-2 border-white -ml-2"></span>
              <span className="w-9 h-9 rounded-full bg-slate-500 border-2 border-white -ml-2"></span>
              <span className="w-9 h-9 rounded-full bg-[#1b2557] text-white text-[10px] font-semibold grid place-items-center border-2 border-white -ml-2">+8k</span>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 font-['JetBrains_Mono',monospace] text-[11px]">
              <span className="px-2 py-1 rounded bg-slate-100 text-slate-600">Stripe</span>
              <span className="px-2 py-1 rounded bg-slate-100 text-slate-600">Datadog</span>
              <span className="px-2 py-1 rounded bg-slate-100 text-slate-600">Vercel</span>
              <span className="px-2 py-1 rounded bg-slate-100 text-slate-600">Shopify</span>
            </div>
          </div>
          <div className="flex items-center gap-4 px-2">
            <span className="w-12 h-12 rounded-xl bg-emerald-900 text-emerald-300 grid place-items-center text-xl">🚀</span>
            <div>
              <div className="text-lg font-semibold">3.8x More Callbacks</div>
              <div className="text-sm text-slate-400">vs. standard PDF resumes</div>
            </div>
          </div>
        </aside>

        <section className="bg-white rounded-3xl shadow-lg p-6 sm:p-8 order-1 lg:order-2">
          <p className="font-['JetBrains_Mono',monospace] text-[11px] tracking-wide text-slate-500 uppercase">
            <span className="text-[#f2a516]">■</span> Developer onboarding · Get started free · 60-sec setup
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.1]">Build a recruiter-ready portfolio from code</h1>
          <p className="mt-3 text-sm text-slate-500 max-w-md">Connect your GitHub or register with email to start turning raw commits into high-impact case studies.</p>

          {error && (
            <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm text-center">
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handleGithub}
            disabled={loading}
            className="mt-6 w-full flex items-center justify-between bg-[#1b2557] hover:bg-[#263070] transition-colors cursor-pointer text-white rounded-xl px-5 py-4 font-medium disabled:opacity-60"
          >
            <span className="flex items-center gap-3">
              <svg className="w-5 h-5" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8z" /></svg>
              Continue with GitHub
            </span>
            <span className="bg-[#f2a516] text-[#111827] font-['JetBrains_Mono',monospace] text-[11px] font-bold px-2 py-1 rounded">1-CLICK IMPORT</span>
          </button>
          <p className="mt-2 text-center font-['JetBrains_Mono',monospace] text-[11px] text-slate-500">🔒 Read-only access to public repos · No credit card required</p>
          
          <div className="flex items-center gap-3 my-5 text-[11px] text-slate-400 tracking-wider">
            <span className="flex-1 h-px bg-slate-200"></span>OR CREATE WITH EMAIL<span className="flex-1 h-px bg-slate-200"></span>
          </div>

          <form onSubmit={handleSubmit} method="post" action="/">
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs font-semibold">Developer Name</span>
                <div className="mt-1 flex items-center bg-slate-100 rounded-lg px-3 py-3 text-sm focus-within:ring-2 focus-within:ring-[#1b2557]/30">
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Chen"
                    className="flex-1 min-w-0 bg-transparent outline-none placeholder:text-slate-400"
                  />
                  <span className="text-slate-400">👤</span>
                </div>
              </label>
              <label className="block">
                <span className="text-xs font-semibold">Work or Personal Email</span>
                <div className="mt-1 flex items-center bg-slate-100 rounded-lg px-3 py-3 text-sm focus-within:ring-2 focus-within:ring-[#1b2557]/30">
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="username"
                    placeholder="alex.chen@developer.io"
                    className="flex-1 min-w-0 bg-transparent outline-none placeholder:text-slate-400"
                  />
                  <span className="text-slate-400">@</span>
                </div>
              </label>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span className="text-xs font-semibold">Primary Target Role</span>
              <span className="text-[11px] text-slate-400">Tailors AI synthesis</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1 text-sm">
              {roles.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                    role === r ? 'bg-[#1b2557] text-white font-medium' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <label className="block mt-5">
              <span className="text-xs font-semibold">Secure Password</span>
              <div className="mt-1 flex items-center bg-slate-100 rounded-lg px-3 py-3 font-['JetBrains_Mono',monospace] text-sm focus-within:ring-2 focus-within:ring-[#1b2557]/30">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                  placeholder="••••••••••••"
                  className="flex-1 min-w-0 bg-transparent outline-none placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                >
                  {showPassword ? '🙈' : '👁'}
                </button>
              </div>
            </label>

            <div className="mt-3 grid grid-cols-4 gap-2">
              <span className={`h-1 rounded ${password.length > 0 ? 'bg-[#f2a516]' : 'bg-slate-200'}`}></span>
              <span className={`h-1 rounded ${password.length >= 4 ? 'bg-[#f2a516]' : 'bg-slate-200'}`}></span>
              <span className={`h-1 rounded ${password.length >= 8 ? 'bg-[#f2a516]' : 'bg-slate-200'}`}></span>
              <span className={`h-1 rounded ${password.length >= 12 ? 'bg-[#111827]' : 'bg-slate-200'}`}></span>
            </div>
            <div className="mt-2 flex justify-between font-['JetBrains_Mono',monospace] text-[11px] text-slate-500">
              <span>◎ {password.length >= 12 ? 'Strong Password' : password.length >= 6 ? 'Good Password' : 'Weak Password'}</span>
              <span>12+ chars, mixed casing &amp; symbols</span>
            </div>

            <div className="mt-5 flex items-center gap-3 bg-[#f2a516]/10 rounded-xl p-3">
              <span className="w-9 h-9 rounded-lg bg-[#f2a516]/20 grid place-items-center">🎓</span>
              <div className="flex-1">
                <div className="text-sm font-semibold">Early-Career &amp; Junior Boost</div>
                <div className="text-xs text-slate-500">Enables guided project framing prompts</div>
              </div>
              <button
                type="button"
                onClick={() => setJunior(!junior)}
                className={`w-11 h-6 rounded-full p-0.5 flex transition-colors cursor-pointer ${
                  junior ? 'bg-[#f2a516] justify-end' : 'bg-slate-300 justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white"></span>
              </button>
            </div>

            <label className="mt-5 flex gap-3 text-xs text-slate-500 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={() => setAgreed(!agreed)}
                className="mt-0.5 w-4 h-4 accent-blue-600 cursor-pointer shrink-0"
              />
              <span>I agree to the <b className="text-[#111827] font-medium">Terms of Service</b>, <b className="text-[#111827] font-medium">Privacy Policy</b>, and authorized GitHub read caching.</span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="mt-5 w-full bg-[#f2a516] hover:bg-[#e0990f] active:scale-[0.99] transition cursor-pointer text-[#111827] font-bold rounded-xl py-4 shadow disabled:opacity-60"
            >
              {loading ? 'Creating Account...' : 'Create Free Developer Account →'}
            </button>

            <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
              <span>Already have an account? <Link to="/login" className="text-[#111827] font-semibold hover:underline">Log in here</Link></span>
              <span className="font-['JetBrains_Mono',monospace] text-[11px]">● Systems 100% Operational</span>
            </div>
          </form>
        </section>

        <aside className="space-y-6 order-3">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <span className="w-8 h-8 rounded-lg bg-slate-100 grid place-items-center text-sm">⟳</span>
              <span className="font-['JetBrains_Mono',monospace] text-[11px] font-bold bg-green-200 text-green-800 px-2 py-0.5 rounded">Zero Config</span>
            </div>
            <h3 className="mt-3 font-semibold">Instant GitHub Ingestion</h3>
            <p className="text-xs text-slate-400">What happens as soon as you connect:</p>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex gap-3">
                <span className="text-slate-500">▣</span>
                <div>
                  <div className="font-semibold">Auto-Parse Tech Stacks</div>
                  <div className="text-xs text-slate-400">Extracts package.json, Docker, and CI metrics automatically.</div>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[#f2a516]">◉</span>
                <div>
                  <div className="font-semibold">STAR Framework Case Studies</div>
                  <div className="text-xs text-slate-400">Turns messy commit logs into engineering problem-solving narratives.</div>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-slate-500">⋖</span>
                <div>
                  <div className="font-semibold">SEO &amp; OpenGraph Cards</div>
                  <div className="text-xs text-slate-400">Ready-to-share social previews built for Twitter and LinkedIn recruiters.</div>
                </div>
              </li>
            </ul>
            <div className="mt-5 rounded-xl bg-[#1b2557] text-white p-4 font-['JetBrains_Mono',monospace] text-[11px] leading-relaxed">
              <div className="flex gap-1.5 mb-3">
                <i className="w-2 h-2 rounded-full bg-red-400"></i>
                <i className="w-2 h-2 rounded-full bg-[#f2a516]"></i>
                <i className="w-2 h-2 rounded-full bg-green-400"></i>
                <span className="ml-2 text-slate-400">analysis-daemon.sh</span>
              </div>
              <div>$ analyzing repo: alexchen/distributed-cache</div>
              <div className="text-green-300">+ Found 14 microservices, 94% test cov.</div>
            </div>
          </div>
          <div className="bg-white/80 rounded-2xl shadow-sm p-5 flex gap-4 items-start">
            <span className="text-slate-500 mt-1">🛡</span>
            <div>
              <div className="font-semibold">Private Repos Protected</div>
              <div className="text-xs text-slate-400">We never request write or internal code access.</div>
            </div>
          </div>
        </aside>
      </main>

      <footer className="flex justify-between px-6 lg:px-16 py-5 text-xs text-slate-400">
        <span>© 2025 PortfolioGenie Inc. Engineered for developers.</span>
        <span className="flex gap-4">
          <a href="#" className="hover:text-[#111827] transition-colors">Privacy</a>
          <a href="#" className="hover:text-[#111827] transition-colors">Terms</a>
        </span>
      </footer>
    </div>
  );
}