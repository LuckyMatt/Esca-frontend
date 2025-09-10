

import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section className="w-full py-8 sm:py-16 px-2 sm:px-0">
      <div className="max-w-3xl mx-auto text-center">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div>
            <h2 className="font-heading text-5xl font-bold text-white uppercase tracking-wider">
              Our Mission: <span className="text-walrus-blue">Trust Through Technology</span>
            </h2>
            <p className="mt-4 text-xl text-gray-light">
              At ESCA, we believe in the power of decentralization to create a fairer and more transparent financial world. Our mission is to provide the most secure and intuitive platform for peer-to-peer asset swaps.
            </p>
            <p className="mt-6 text-lg text-gray-light">
              By building on the high-performance Sui blockchain, we eliminate counterparty risk and empower users to transact with confidence. We are committed to pushing the boundaries of what's possible in DeFi, with a focus on security, user experience, and accessibility for everyone.
            </p>
          </div>
          <div className="mt-12 lg:mt-0">
            <div className="relative">
              <div className="absolute -inset-2 bg-walrus-blue rounded-sm opacity-20 blur-xl"></div>
              <img 
                className="relative rounded-sm shadow-2xl ring-1 ring-white/10" 
                src="https://images.unsplash.com/photo-1639755290323-8555942436f8?q=80&w=1200&auto=format&fit=crop" 
                alt="Blockchain technology visual" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;