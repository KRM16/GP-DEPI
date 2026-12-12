import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { fetchGitHubProfile, fetchGitHubRepos, cleanUsername } from '../services/githubService';
import { generateFullPortfolio } from '../services/aiService';
import { loadLocal, loadRemote, pickNewest } from '../services/portfolioService';
import TerminalTemplate from './portfolio/TerminalTemplate';
import MinimalTemplate from './portfolio/MinimalTemplate';
import BentoTemplate from './portfolio/BentoTemplate';

async function resolvePortfolio(username) {
  // No username in the URL: show the latest portfolio generated on this device
  if (!username) {
    const latest = loadLocal();
    if (latest) return latest;
    throw new Error('No developer specified to view portfolio.');
  }

  const clean = cleanUsername(username);

  // 1. Published copy (works for any visitor) and local copy (works for the owner); newest wins
  const [remote, local] = [await loadRemote(clean), loadLocal(clean)];
  const saved = pickNewest(local, remote);
  if (saved) return saved;

  // 2. Nobody generated one yet: build a default portfolio straight from GitHub
  const [profile, repos] = await Promise.all([fetchGitHubProfile(clean), fetchGitHubRepos(clean)]);
  return generateFullPortfolio({
    profile,
    selectedRepos: repos.filter((r) => !r.fork).slice(0, 4),
    template: 'bento-architect',
    primaryRole: 'Software Engineer',
  });
}

export default function PortfolioView() {
  const { username } = useParams();
  const key = username || '';
  // Result is tagged with the username it belongs to, so "loading" is derived (no setState in effect)
  const [result, setResult] = useState({ key: null, portfolio: null, error: '' });
  const [copied, setCopied] = useState(false);
  const { githubUsername } = useAuth();

  useEffect(() => {
    let cancelled = false;
    resolvePortfolio(username)
      .then((portfolio) => !cancelled && setResult({ key, portfolio, error: '' }))
      .catch((err) =>
        !cancelled &&
        setResult({ key, portfolio: null, error: err.message || 'Could not fetch GitHub profile.' })
      );
    return () => {
      cancelled = true;
    };
  }, [username, key]);

  const loading = result.key !== key;
  const portfolio = loading ? null : result.portfolio;

  // Page title / description for browser tabs and shares
  useEffect(() => {
    if (!portfolio) return;
    const { developer } = portfolio;
    const previousTitle = document.title;
    document.title = `${developer.name} — ${developer.role} | PortfolioGenie`;
    let meta = document.querySelector('meta[name="description"]');
    const previousDescription = meta?.getAttribute('content');
    if (meta) {
      meta.setAttribute('content', developer.bio || `${developer.name}'s developer portfolio, built from GitHub.`);
    }
    return () => {
      document.title = previousTitle;
      if (meta && previousDescription != null) meta.setAttribute('content', previousDescription);
    };
  }, [portfolio]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this link:', window.location.href);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center font-mono" role="status">
        <Sparkles className="w-8 h-8 text-amber-400 animate-spin mb-4" />
        <h2 className="text-base font-bold">Assembling Portfolio…</h2>
        <p className="text-xs text-slate-400 mt-1">Reading GitHub repositories</p>
      </div>
    );
  }

  if (!portfolio) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 text-center">
        <h2 className="text-xl font-bold text-white mb-2">Portfolio Not Found</h2>
        <p className="text-sm text-slate-400 mb-6">{result.error || 'Account data could not be retrieved.'}</p>
        <Link to="/builder" className="px-5 py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-xl">
          Open Studio to Generate
        </Link>
      </div>
    );
  }

  const owner = portfolio.developer.username;
  // Yours if you signed in with this GitHub account, or if it was generated on this device
  const isOwner =
    (!!githubUsername && githubUsername.toLowerCase() === owner.toLowerCase()) || !!loadLocal(owner);
  const builderLink = isOwner ? `/builder?user=${encodeURIComponent(owner)}` : '/builder';
  const props = { portfolio, copied, onCopy: handleCopyLink, isOwner, builderLink };
  if (portfolio.template === 'terminal-neo') return <TerminalTemplate {...props} />;
  if (portfolio.template === 'modern-minimalist') return <MinimalTemplate {...props} />;
  return <BentoTemplate {...props} />;
}
