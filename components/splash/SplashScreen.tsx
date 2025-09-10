import React from 'react';
import HeroSection from './HeroSection';
import LogoCloud from './LogoCloud';

interface SplashScreenProps {
  onGetStarted: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onGetStarted }) => {
  return (
  <div className="min-h-screen flex flex-col bg-brand-light dark:bg-brand-dark w-full">
      <HeroSection onGetStarted={onGetStarted} />
      <LogoCloud />
    </div>
  );
};

export default SplashScreen;