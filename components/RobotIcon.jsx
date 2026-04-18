export default function RobotIcon({ size = 'default', className = '' }) {
  const sizeClass = size === 'small' ? 'icon-small' : size === 'medium' ? 'icon-medium' : '';
  return (
    <svg className={`github-icon ${sizeClass} ${className}`} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8.5 8.5c0-1.5 1-2.5 2.5-2.5h3c1.5 0 2.5 1 2.5 2.5v15c0 1.5-1 2.5-2.5 2.5h-3c-1.5 0-2.5-1-2.5-2.5v-15z" fill="#fff" opacity="0.9"/>
      <path d="M17.5 8.5c0-1.5 1-2.5 2.5-2.5h3c1.5 0 2.5 1 2.5 2.5v15c0 1.5-1 2.5-2.5 2.5h-3c-1.5 0-2.5-1-2.5-2.5v-15z" fill="#fff" opacity="0.6"/>
      <line x1="23" y1="10" x2="27" y2="10" stroke="#000" strokeWidth="1"/>
      <line x1="23" y1="14" x2="26" y2="14" stroke="#000" strokeWidth="1"/>
      <line x1="23" y1="18" x2="27" y2="18" stroke="#000" strokeWidth="1"/>
      <line x1="23" y1="22" x2="25" y2="22" stroke="#000" strokeWidth="1"/>
      <circle cx="27" cy="10" r="1" fill="#000"/>
      <circle cx="26" cy="14" r="1" fill="#000"/>
      <circle cx="27" cy="18" r="1" fill="#000"/>
      <circle cx="20" cy="13" r="2.5" fill="#0a0a0a"/>
      <circle cx="20" cy="13" r="1.5" fill="#fff"/>
      <circle cx="20.5" cy="12.5" r="0.5" fill="#0a0a0a"/>
      <line x1="18" y1="19" x2="22" y2="19" stroke="#000" strokeWidth="1.5"/>
      <line x1="19" y1="21" x2="21" y2="21" stroke="#000" strokeWidth="1"/>
      <circle cx="12" cy="13" r="2.5" fill="#0a0a0a"/>
      <path d="M10 18 Q12 20 14 18" stroke="#000" strokeWidth="1.5" fill="none"/>
      <line x1="16" y1="6" x2="16" y2="26" stroke="#000" strokeWidth="0.5" opacity="0.3"/>
    </svg>
  );
}
