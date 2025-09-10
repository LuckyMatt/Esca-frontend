import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark w-full">
      <div className="container mx-auto px-2 sm:px-4 lg:px-8 py-8">
        <div className="text-center text-sm text-brand-gray">
          <p>&copy; {new Date().getFullYear()} ESCA. All Rights Reserved.</p>
          <p className="mt-1">Modern, Secure Asset Swaps.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;