import React from 'react';
// FIX: Property 'balance' does not exist on type 'WalletContextState'. Import and use `useAccountBalance` hook to fetch balance.
import { useWallet, useAccountBalance } from '@suiet/wallet-kit';
import Card from '../ui/Card';

const WalletInfo: React.FC = () => {
  const { account } = useWallet();
  // FIX: `balance` is not returned from `useWallet`. Get it from `useAccountBalance` instead.
  const { balance } = useAccountBalance();

  const formatAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`;

  if (!account) {
    return null;
  }

  return (
    <Card className="p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-brand-dark dark:text-white">Connected Wallet</h2>
          <p className="text-brand-gray dark:text-gray-400 mt-1 break-all font-mono text-sm">{account.address}</p>
        </div>
        <div className="text-right flex-shrink-0">
            <p className="text-sm text-brand-gray dark:text-gray-400 font-medium">Balance</p>
            <p className="text-3xl font-semibold text-brand-orange">
                {balance !== null ? (Number(balance) / 1_000_000_000).toFixed(4) : '0.0000'} SUI
            </p>
        </div>
      </div>
    </Card>
  );
};

export default WalletInfo;