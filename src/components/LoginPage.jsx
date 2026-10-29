import { useState } from "react";
import {
  AtSign,
  KeyRound,
  Eye,
  EyeOff,
  ArrowRight,
  Lock,
  TrendingUp,
  CheckCircle2,
  Terminal,
  Wand2,
} from "lucide-react";

/*
  Setup:
  1. npm i lucide-react
  2. Add to index.html <head>:
     <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
  3. tailwind.config.js -> theme.extend.fontFamily:
     sans: ["Inter", "sans-serif"], mono: ["JetBrains Mono", "monospace"]
*/

const NAVY = "bg-[#111a45]";
const YELLOW = "bg-[#fbad1c]";

function GithubIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function Header() {
  return (
    <header className="w-full border-b border-slate-100 bg-white/70 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <a href="/" className="flex items-center gap-2">
          <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${NAVY} text-[#fbad1c]`}>
            <Wand2 size={16} />
          </span>
          <span className="text-lg font-semibold tracking-tight text-[#111a45]">PortfolioGenie</span>
        </a>
        <nav className="flex items-center gap-6 text-sm text-slate-600">
          <a href="/" className="hover:text-[#111a45]">Back to Home</a>
          <a href="/help" className="hover:text-[#111a45]">Need help?</a>
        </nav>
      </div>
    </header>
  );
}

function WebhookCard() {
  return (
    <aside className="absolute right-6 top-[22%] hidden w-[268px] rounded-xl bg-white p-3 shadow-lg shadow-slate-200/70 xl:block">
      <div className="flex items-center justify-between font-mono text-[10px] font-medium text-slate-600">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-green-400" />
          GITHUB WEBHOOK ACTIVE
        </span>
        <span className="rounded bg-indigo-50 px-1.5 py-0.5 font-bold text-[#111a45]">LIVE</span>
      </div>
      <div className="mt-3 rounded-lg bg-slate-50 p-3">
        <div className="flex items-center justify-between font-mono text-xs font-bold text-[#111a45]">
          <span>repo: devpulse-engine</span>
          <span className={`rounded px-1.5 py-0.5 text-[10px] ${NAVY} text-[#fbad1c]`}>v2.4</span>
        </div>
        <p className="mt-1 text-[11px] text-slate-500">28 commits aggregated · Case study ready</p>
      </div>
      <p className="mt-3 flex items-center gap-1.5 font-mono text-[10px] text-slate-600">
        <CheckCircle2 size={12} className="text-green-500" />
        AST parsing complete: 4 projects linked
      </p>
    </aside>
  );
}

function StatsCard() {
  return (
    <aside className="absolute bottom-[10%] left-9 hidden w-[242px] rounded-xl bg-white p-4 shadow-lg shadow-slate-200/70 xl:block">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-orange-500">
          <TrendingUp size={16} />
        </span>
        <div>
          <p className="text-base font-semibold text-[#111a45]">3.8x More Views</p>
          <p className="text-xs text-slate-500">vs. standard static READMEs</p>
        </div>
      </div>
      <div className="mt-3 h-1.5 w-full rounded-full bg-indigo-50">
        <div className={`h-full w-[84%] rounded-full ${YELLOW}`} />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] font-medium text-slate-600">
        <span>Recruiter Engagement</span>
        <span className="font-bold text-[#111a45]">84% Match</span>
      </div>
    </aside>
  );
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // TODO: call your auth API here
      console.log({ email, password, remember });
    } finally {
      setLoading(false);
    }
  };

  const handleGithub = () => {
    // TODO: redirect to your GitHub OAuth endpoint
    console.log("github oauth");
  };

  const inputWrap =
    "flex items-center gap-2 rounded-lg bg-indigo-50/70 px-3 h-11 ring-1 ring-transparent focus-within:ring-[#fbad1c] transition";

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-slate-50/60 font-sans text-[#111a45]">
      {/* soft background glows */}
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-orange-100/60 blur-3xl" />

      <Header />

      <main className="relative flex flex-1 items-start justify-center px-4 pb-16 pt-14">
        <WebhookCard />
        <StatsCard />

        <div className="w-full max-w-[436px]">
          <div className="rounded-2xl bg-white p-5 shadow-xl shadow-slate-200/70">
            {/* heading */}
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 font-mono text-[10px] font-medium text-slate-600">
                <Terminal size={12} />
                DEVELOPER PORTAL • V2.8
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              </span>
              <h1 className="mt-3 text-3xl font-bold tracking-tight">Welcome back, Developer</h1>
              <p className="mx-auto mt-2 max-w-[300px] text-sm leading-snug text-slate-600">
                Continue transforming messy commits into high-conviction recruiter case studies.
              </p>
            </div>

            {/* GitHub */}
            <button
              type="button"
              onClick={handleGithub}
              className={`mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg ${NAVY} text-white transition hover:bg-[#1a2560] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fbad1c] focus-visible:ring-offset-2`}
            >
              <GithubIcon className="h-5 w-5" />
              <span className="text-base font-medium">Continue with GitHub</span>
              <span className={`rounded px-2 py-1 font-mono text-[10px] font-bold text-[#111a45] ${YELLOW}`}>
                RECRUITER SYNC
              </span>
            </button>
            <p className="mt-2 flex items-center justify-center gap-1.5 font-mono text-[10px] text-slate-600">
              <Lock size={11} className="text-green-600" />
              Read-only repository access · Verified OAuth application
            </p>

            {/* divider */}
            <div className="my-4 flex items-center gap-3">
              <span className="h-px flex-1 bg-slate-200" />
              <span className="font-mono text-[10px] text-slate-500">OR SIGN IN WITH EMAIL</span>
              <span className="h-px flex-1 bg-slate-200" />
            </div>

            {/* form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <label htmlFor="email" className="font-semibold">Work / Developer Email</label>
                  <span className="font-mono text-[10px] text-slate-500">SSO Enabled</span>
                </div>
                <div className={inputWrap}>
                  <AtSign size={16} className="text-slate-400" />
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex.chen@developer.io"
                    className="w-full bg-transparent font-mono text-xs text-[#111a45] placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <label htmlFor="password" className="font-semibold">Password</label>
                  <a href="/forgot-password" className="font-mono text-[10px] font-medium text-amber-700 hover:underline">
                    Forgot password?
                  </a>
                </div>
                <div className={inputWrap}>
                  <KeyRound size={16} className="text-slate-400" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-transparent font-mono text-xs text-[#111a45] placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="text-slate-500 hover:text-[#111a45]"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#111a45]"
                />
                Remember this workstation for 30 days
              </label>

              <button
                type="submit"
                disabled={loading}
                className={`flex h-11 w-full items-center justify-center gap-2 rounded-lg ${YELLOW} text-base font-semibold text-[#111a45] transition hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111a45] focus-visible:ring-offset-2 disabled:opacity-60`}
              >
                {loading ? "Signing in…" : "Sign in to workspace"}
                {!loading && <ArrowRight size={16} />}
              </button>
            </form>

            {/* trust strip */}
            <div className="mt-4 flex items-center gap-3 rounded-lg bg-indigo-50/70 p-3">
              <div className="flex -space-x-2">
                <span className="z-10 flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 font-mono text-[9px] font-bold ring-2 ring-white">JS</span>
                <span className="z-20 flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 font-mono text-[9px] font-bold ring-2 ring-white">PY</span>
                <span className={`z-30 flex h-7 w-7 items-center justify-center rounded-full ${NAVY} text-white ring-2 ring-white`}>
                  <Terminal size={12} />
                </span>
              </div>
              <div className="text-[11px] leading-tight text-slate-600">
                <p className="flex items-center gap-1 font-semibold text-[#111a45]">
                  <CheckCircle2 size={12} className="text-green-500" />
                  Trusted by 12,000+ Engineers
                </p>
                <p>Accepted at Stripe, Cloudflare, Linear &amp; Seed stage startups</p>
              </div>
            </div>

            <p className="mt-4 text-center text-sm text-slate-600">
              Don't have an automated portfolio yet?{" "}
              <a href="/signup" className="font-medium text-[#111a45] underline underline-offset-2">
                Create an account free
              </a>
            </p>
          </div>

          {/* card footer */}
          <div className="mt-3 flex items-center justify-between px-2 font-mono text-[10px] text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
              Systems 100% Operational
            </span>
            <span className="flex items-center gap-3">
              <a href="/cli-login" className="hover:text-[#111a45]">CLI Login</a>
              <span>·</span>
              <a href="/saml" className="hover:text-[#111a45]">Enterprise SAML</a>
            </span>
          </div>
        </div>
      </main>

      <footer className="bg-indigo-50/70">
        <div className="mx-auto flex h-10 max-w-6xl items-center justify-between px-6 text-xs text-slate-600">
          <span>© 2025 PortfolioGenie Inc. Engineered for developers.</span>
          <span className="flex gap-4">
            <a href="/privacy" className="hover:text-[#111a45]">Privacy</a>
            <a href="/terms" className="hover:text-[#111a45]">Terms</a>
          </span>
        </div>
      </footer>
    </div>
  );
}
