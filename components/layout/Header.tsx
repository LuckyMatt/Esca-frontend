import React from 'react';
import { ConnectButton } from '@suiet/wallet-kit';
import Logo from '../ui/Logo';
import Toggle from '../ui/Toggle';
import { useTheme } from '../../hooks/useTheme';
import { Link } from 'react-router-dom';

const SunIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.95-4.243l-1.59-1.59M3 12h2.25m.386-6.364l1.59 1.59" />
  </svg>
);

const MoonIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
  </svg>
);

type HeaderProps = {
  onGoHome: () => void;
};

import { useState } from 'react';

const HamburgerIcon: React.FC<{ onClick: () => void; open: boolean }> = ({ onClick, open }) => (
  <button
    className="md:hidden flex items-center justify-center p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
    aria-label={open ? 'Close menu' : 'Open menu'}
    onClick={onClick}
  >
    <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-7 w-7 text-brand-dark dark:text-white">
      {open ? (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
      )}
    </svg>
  </button>
);

const Header: React.FC<HeaderProps> = ({ onGoHome }) => {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogoClick = () => {
    window.location.href = '/';
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-2 sm:px-4">
      <div className="w-full max-w-6xl mx-auto bg-white/80 dark:bg-brand-dark/80 backdrop-blur-md border border-gray-200/80 dark:border-gray-500/20 rounded-lg flex items-center justify-between h-16 px-2 sm:px-6 shadow-sm">
  <button onClick={handleLogoClick} aria-label="Go to homepage" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded">
          <Logo className="h-8" />
        </button>
        <nav className="hidden md:flex items-center space-x-4 sm:space-x-8">
          <Link to="/features" className="text-sm font-medium text-brand-gray dark:text-gray-400 hover:text-brand-dark dark:hover:text-white transition-colors">Features</Link>
          <Link to="/casestudies" className="text-sm font-medium text-brand-gray dark:text-gray-400 hover:text-brand-dark dark:hover:text-white transition-colors">Case Studies</Link>
          <Link to="/about" className="text-sm font-medium text-brand-gray dark:text-gray-400 hover:text-brand-dark dark:hover:text-white transition-colors">About</Link>
        </nav>
        <HamburgerIcon onClick={() => setMenuOpen(!menuOpen)} open={menuOpen} />
        <div className="flex items-center space-x-2 sm:space-x-4">
          <Toggle
            checked={theme === 'dark'}
            onChange={toggleTheme}
            srLabel="Toggle dark mode"
            IconOn={MoonIcon}
            IconOff={SunIcon}
          />
          <div className="esca-connect-button">
            <ConnectButton>Connect Wallet</ConnectButton>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {menuOpen && (
        <nav className="md:hidden absolute top-20 left-0 right-0 bg-white dark:bg-brand-dark border-b border-gray-200 dark:border-gray-700 shadow-lg rounded-b-lg flex flex-col items-center py-4 space-y-2 animate-fade-in-up">
          <Link to="/features" className="text-base font-medium text-brand-gray dark:text-gray-400 hover:text-brand-dark dark:hover:text-white transition-colors" onClick={() => setMenuOpen(false)}>Features</Link>
          <Link to="/casestudies" className="text-base font-medium text-brand-gray dark:text-gray-400 hover:text-brand-dark dark:hover:text-white transition-colors" onClick={() => setMenuOpen(false)}>Case Studies</Link>
          <Link to="/about" className="text-base font-medium text-brand-gray dark:text-gray-400 hover:text-brand-dark dark:hover:text-white transition-colors" onClick={() => setMenuOpen(false)}>About</Link>
        </nav>
      )}
      <style>{`
        .esca-connect-button .wkit-button {
          background-color: #FF5C4A !important;
          color: #FFFFFF !important;
          font-family: 'Satoshi', sans-serif !important;
          font-weight: 500 !important;
          border-radius: 6px !important;
          transition: background-color 0.2s ease;
          font-size: 14px !important;
          padding: 8px 16px !important;
        }
        .esca-connect-button .wkit-button:hover {
          background-color: #E04A38 !important;
        }
        .esca-connect-button .wkit-button-icon {
          display: none !important;
        }
      `}</style>
    </header>
  );
};

export default Header;
