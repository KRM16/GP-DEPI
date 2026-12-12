import TerminalTemplate from '../../components/portfolio/TerminalTemplate';
import MinimalTemplate from '../../components/portfolio/MinimalTemplate';
import BentoTemplate from '../../components/portfolio/BentoTemplate';

/** Same selection logic as PortfolioView, so tests cover every template id. */
export default function PortfolioTemplates({ portfolio }) {
  const props = { portfolio, copied: false, onCopy: () => {}, isOwner: true, builderLink: '/builder' };
  if (portfolio.template === 'terminal-neo') return <TerminalTemplate {...props} />;
  if (portfolio.template === 'modern-minimalist') return <MinimalTemplate {...props} />;
  return <BentoTemplate {...props} />;
}
