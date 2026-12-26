const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
export const ArrowRight = () => <Icon d="M5 12h14M13 6l6 6-6 6" />;
export const ArrowLeft = () => <Icon d="M19 12H5M11 6l-6 6 6 6" />;
export const ArrowUp = () => <Icon d="M12 19V5M6 11l6-6 6 6" />;
export const Close = () => <Icon d="M6 6l12 12M18 6L6 18" />;
export const Bars = () => <Icon d="M4 6h16M4 12h16M4 18h16" />;
export const Check = () => <Icon d="M6 12.5l4 4 8-9" />;
