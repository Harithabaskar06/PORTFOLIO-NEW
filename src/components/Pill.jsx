import { Link } from 'react-router';
import { ArrowRight } from './Icons.jsx';

// Primary pills carry an arrow badge; `quiet` pills are outlined.
export default function Pill({ children, quiet, to, href, ...rest }) {
  const props = { className: quiet ? 'pill pill-quiet' : 'pill', ...rest };
  const inner = quiet ? children : <>{children}<span className="pill-badge"><ArrowRight /></span></>;
  if (to) return <Link to={to} {...props}>{inner}</Link>;
  if (href) return <a href={href} target="_blank" rel="noreferrer" {...props}>{inner}</a>;
  return <button type="button" {...props}>{inner}</button>;
}
