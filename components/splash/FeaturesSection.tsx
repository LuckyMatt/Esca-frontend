

import React from 'react';
import Card from '../ui/Card';

const features = [
  {
    name: 'Decentralized Escrow',
    description: 'Assets are locked in a secure smart contract, eliminating the need for trusted intermediaries.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
  },
  {
    name: 'Sui Wallet Integration',
    description: 'Seamlessly connect your Suiet wallet for a secure and user-friendly experience. Your keys, your assets.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 3a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 12m15 3H6" />
      </svg>
    ),
  },
  {
    name: 'Dual-Party Approval',
    description: 'Swaps only execute when both parties have cryptographically approved the transaction.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
   {
    name: 'Full Transparency',
    description: 'All escrow details and histories are publicly verifiable on the Sui blockchain for ultimate transparency.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
      </svg>
    ),
  }
];

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-32 bg-black-pearl border-y border-gray-light/10">
          <div className="max-w-4xl mx-auto text-center">
        <div className="text-center">
          <h2 className="font-heading text-5xl font-bold text-white uppercase tracking-wider">
            Why Choose ESCA?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-light">
            A suite of powerful features designed for secure and efficient asset swapping.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div key={feature.name} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.15}s` }}>
              <Card className="h-full group">
                <div className="p-8">
                  <div className="text-walrus-blue">
                    {feature.icon}
                  </div>
                  <h3 className="mt-6 font-heading text-2xl font-semibold text-white uppercase tracking-wider">{feature.name}</h3>
                  <p className="mt-2 text-base text-gray-light">{feature.description}</p>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
        <section className="w-full py-8 sm:py-16 bg-brand-light dark:bg-brand-dark px-2 sm:px-0">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-brand-dark dark:text-white mb-4">Features</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 mt-8">
              <li className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 sm:p-6">
  );
};

export default FeaturesSection;