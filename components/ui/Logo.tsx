import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* SVG Icon */}
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 w-auto">
         <defs>
          <linearGradient id="logoGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF8A7D" />
            <stop offset="100%" stopColor="#FF5C4A" />
          </linearGradient>
        </defs>
        <path d="M4 0C1.79086 0 0 1.79086 0 4V24C0 26.2091 1.79086 28 4 28H24C26.2091 28 28 26.2091 28 24V4C28 1.79086 26.2091 0 24 0H4Z" fill="#111111"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M8 8H15V15H8V8ZM13 13H20V20H13V13Z" fill="url(#logoGradient)"/>
      </svg>
      {/* Wordmark */}
      <span className="font-black text-2xl tracking-tighter text-brand-dark dark:text-white">ESCA</span>
    </div>
  );
};

export default Logo;