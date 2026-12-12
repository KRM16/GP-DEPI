import { Link } from 'react-router-dom';
import Navbar from './Navbar';

const PAGES = {
  privacy: {
    title: 'Privacy',
    body: [
      'PortfolioGenie only reads public data from GitHub (profile and public repositories). We never ask for write access or access to private repositories.',
      'Your account is handled by Firebase Authentication. Portfolios you generate are stored in your browser, and — if you are signed in — published to our database so that your public link works for other people.',
      'This is a student project (DEPI). Questions or deletion requests: support@portfoliogenie.dev.',
    ],
  },
  terms: {
    title: 'Terms',
    body: [
      'PortfolioGenie is a student project provided as-is, without warranties.',
      'Portfolio content is generated from public GitHub data. You are responsible for reviewing what is published under your name before sharing it.',
    ],
  },
  help: {
    title: 'Help',
    body: [
      'Sign in (GitHub recommended), open AI Studio, pick up to 4 repositories and a template, then press Generate.',
      'To get a public link that works for other people, sign in before generating. Otherwise the portfolio is saved on this device only.',
      'Need more help? Email support@portfoliogenie.dev.',
    ],
  },
};

export default function InfoPage({ page }) {
  const { title, body } = PAGES[page];
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-[#0f172a] mb-6">{title}</h1>
        <div className="space-y-4 text-slate-700 leading-relaxed">
          {body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <Link to="/" className="inline-block mt-8 text-sm font-semibold text-amber-700 hover:underline">
          ← Back to home
        </Link>
      </main>
    </div>
  );
}
