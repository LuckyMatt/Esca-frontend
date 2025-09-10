import React from 'react';
import Button from '../ui/Button';

const HeroSection: React.FC<{ onGetStarted: () => void }> = ({ onGetStarted }) => {
  return (
    <section className="relative w-full flex flex-col items-center justify-center pt-32 pb-20 px-4 text-center overflow-hidden">
        {/* Floating "Milk" Background */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden blur-3xl opacity-50 dark:opacity-40">
            <div 
              className="absolute top-[10%] left-[5%] w-72 h-72 bg-brand-orange rounded-full animate-liquid-float"
              style={{ animationDuration: '30s' }}
            ></div>
            <div 
              className="absolute top-[20%] right-[10%] w-96 h-96 bg-gray-200 dark:bg-gray-800 rounded-full animate-liquid-float"
              style={{ animationDuration: '35s', animationDelay: '-5s' }}
            ></div>
            <div 
              className="absolute bottom-[15%] left-[20%] w-80 h-80 bg-brand-orange rounded-full animate-liquid-float"
              style={{ animationDuration: '28s', animationDelay: '-10s' }}
            ></div>
             <div 
              className="absolute bottom-[5%] right-[25%] w-64 h-64 bg-gray-200 dark:bg-gray-800 rounded-full animate-liquid-float"
              style={{ animationDuration: '32s', animationDelay: '-15s' }}
            ></div>
        </div>

        {/* Content */}
        <div className="relative z-10 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl font-medium text-brand-dark dark:text-gray-100">
              Always <span className="text-brand-orange">Secure</span>
            </h1>
            <h2 className="text-6xl sm:text-8xl font-black text-brand-dark dark:text-white mt-2 tracking-tighter">
              Escrow Swaps
            </h2>
            <p className="mt-6 max-w-xl mx-auto text-lg text-brand-gray dark:text-gray-400">
              Experience the full potential of decentralized asset swaps with ESCA. Secure, transparent, and user-controlled.
            </p>
            <div className="mt-8">
                <Button onClick={onGetStarted} size="lg">
                    Launch App
                </Button>
            </div>
        </div>
    </section>
  );
};

export default HeroSection;