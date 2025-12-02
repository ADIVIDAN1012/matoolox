import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <svg
    className={className}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="4" y="4" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="2.5"/>
    <rect x="18" y="4" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="2.5"/>
    <rect x="4" y="18" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="2.5"/>
    <path d="M19.5 23L22.5 26L28.5 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default Logo;