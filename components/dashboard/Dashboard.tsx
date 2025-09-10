import React, { useState } from 'react';
import { useWallet, ConnectButton } from '@suiet/wallet-kit';
import WalletInfo from './WalletInfo';
import CreateEscrow from './CreateEscrow';
import EscrowList from './EscrowList';
import Card from '../ui/Card';

const ConnectWalletPrompt: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="max-w-md w-full text-center animate-fade-in-up">
      <Card className="p-10">
        <h2 className="text-3xl font-bold text-brand-dark dark:text-white">
          Connect Your Wallet
        </h2>
        <p className="mt-4 text-brand-gray dark:text-gray-400">
          Connect your Sui wallet to manage your escrows and create new swaps.
        </p>
        <div className="mt-8 esca-connect-button-dashboard">
          <ConnectButton>Connect Suiet Wallet</ConnectButton>
        </div>
      </Card>
    </div>
    <style>{`
      .esca-connect-button-dashboard .wkit-button {
        background-color: #FF5C4A !important;
        color: #FFFFFF !important;
        font-family: 'Satoshi', sans-serif !important;
        font-weight: 700 !important;
        border-radius: 8px !important;
        transition: background-color 0.2s ease;
        padding: 0.75rem 2rem !important;
        font-size: 1rem !important;
      }
      .esca-connect-button-dashboard .wkit-button:hover {
        background-color: #E04A38 !important;
      }
    `}</style>
  </div>
);

type Tab = 'myEscrows' | 'createEscrow';

const Dashboard: React.FC = () => {
  const { connected } = useWallet();
  const [activeTab, setActiveTab] = useState<Tab>('myEscrows');

  if (!connected) {
    return (
      <div className="w-full max-w-4xl mx-auto px-2 sm:px-4 pt-32 pb-12">
        <ConnectWalletPrompt />
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-2 sm:px-4 pt-28 pb-12 animate-fade-in-up">
      <WalletInfo />

      <div className="mt-12">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="-mb-px flex flex-wrap gap-2 sm:space-x-8" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('myEscrows')}
              className={`${
                activeTab === 'myEscrows'
                  ? 'border-brand-orange text-brand-orange'
                  : 'border-transparent text-brand-gray dark:text-gray-400 hover:text-brand-dark dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-500'
              } whitespace-nowrap py-4 px-2 sm:px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              My Escrows
            </button>
            <button
              onClick={() => setActiveTab('createEscrow')}
              className={`${
                activeTab === 'createEscrow'
                  ? 'border-brand-orange text-brand-orange'
                  : 'border-transparent text-brand-gray dark:text-gray-400 hover:text-brand-dark dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-500'
              } whitespace-nowrap py-4 px-2 sm:px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              Create New Escrow
            </button>
          </nav>
        </div>
      </div>

      <div className="mt-8">
        {activeTab === 'myEscrows' && <EscrowList />}
        {activeTab === 'createEscrow' && <CreateEscrow onEscrowCreated={() => setActiveTab('myEscrows')} />}
      </div>
    </div>
  );
};

export default Dashboard;