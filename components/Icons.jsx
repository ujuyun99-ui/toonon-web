const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export const LogoMark = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...base} stroke="#fff" strokeWidth="2.6"><path d="M6 4v16M6 4h9a5 5 0 0 1 0 10H6" /></svg>
);
export const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...base}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
);
export const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
);
export const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base}><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" /></svg>
);
export const BellIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>
);
export const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base}><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M11 18h2" /></svg>
);
export const CardIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base}><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>
);
export const CheckIcon = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" {...base} stroke="#fff" strokeWidth="2.6"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
export const BlockIcon = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" {...base} strokeWidth="2.4"><circle cx="12" cy="12" r="9" /><path d="M6 6l12 12" /></svg>
);
