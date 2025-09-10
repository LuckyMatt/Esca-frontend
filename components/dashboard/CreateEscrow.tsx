import React, { useState } from 'react';
import { useWallet } from '@suiet/wallet-kit';
import { createEscrow, createKey, createLocked } from '../../services/suiService';
import type { NewEscrow } from '../../types';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { SuiClient } from '@mysten/sui.js/client';

interface CreateEscrowProps {
  onEscrowCreated: () => void;
}

const client = new SuiClient({ url: 'https://fullnode.testnet.sui.io:443' }); // or use testnet/devnet as needed

const CreateEscrow: React.FC<CreateEscrowProps> = ({ onEscrowCreated }) => {
  const { account, signAndExecuteTransactionBlock } = useWallet();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    counterparty: '',
    offeredAssetType: '0x2::sui::SUI',
    offeredAssetAmount: '',
    requestedAssetType: '',
    requestedAssetAmount: '',
    expiresInDays: '30'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!account) {
      setError('Please connect your wallet first.');
      return;
    }
    // Defensive checks for asset type and amount
    if (!formData.offeredAssetType || !formData.offeredAssetAmount) {
      setError('Please enter a valid asset type and amount to offer.');
      return;
    }
    if (!formData.requestedAssetType || !formData.requestedAssetAmount) {
      setError('Please enter a valid asset type and amount to request.');
      return;
    }
    setIsLoading(true);
    setError(null);

    try {
      // 1. Generate a unique keyId (for demo, use a random string; in production, use a real Sui object or on-chain ID)
      const keyId = '0x' + Math.floor(Math.random() * 1e16).toString(16);

      // 2. Create the key on-chain
      await createKey(keyId, formData.offeredAssetType, signAndExecuteTransactionBlock);

      // 3. Find a SUI coin object owned by the user
      const coins = await client.getOwnedObjects({
        owner: account.address,
        filter: { StructType: '0x2::coin::Coin<0x2::sui::SUI>' },
      });
      if (!coins.data.length) {
        setError('No SUI coins found in your wallet.');
        setIsLoading(false);
        return;
      }
      const assetId = coins.data[0].data.objectId;

      // 4. Create the locked asset on-chain
      const lockedResult = await createLocked(keyId, assetId, formData.offeredAssetType, signAndExecuteTransactionBlock);
      // Extract the lockedId from the transaction result
      let lockedId = null;
      if (lockedResult.effects && lockedResult.effects.created && lockedResult.effects.created.length > 0) {
        lockedId = lockedResult.effects.created[0].reference.objectId;
      }
      if (!lockedId) {
        setError('Failed to create locked asset.');
        setIsLoading(false);
        return;
      }

      // 5. Prepare other arguments
      const recipientExchangeKeyId = '0x' + Math.floor(Math.random() * 1e16).toString(16); // or fetch/generate as needed
      const recipientAddress = formData.counterparty;
      const verifierAddress = account.address;
      const typeArg = formData.offeredAssetType;

      // 6. Create the escrow on-chain
      await createEscrow(
        keyId,
        lockedId,
        recipientExchangeKeyId,
        recipientAddress,
        verifierAddress,
        typeArg,
        signAndExecuteTransactionBlock
      );

      onEscrowCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const inputStyles = "mt-1 block w-full rounded-md border-gray-300 bg-gray-50/50 shadow-sm focus:border-brand-orange focus:ring-brand-orange sm:text-sm dark:text-white dark:bg-gray-800 dark:border-gray-600";
  const labelStyles = "block text-sm font-medium text-brand-gray dark:text-gray-400";

  return (
  <Card>
    <form onSubmit={handleSubmit} className="p-4 sm:p-8 space-y-6">
    <h3 className="text-2xl font-bold text-brand-dark dark:text-white">Create a New Escrow</h3>
        
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
      <div className="space-y-4 p-2 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
        <h4 className="font-semibold text-brand-orange">You Offer</h4>
        <div>
          <label htmlFor="offeredAssetType" className={labelStyles}>Asset Type</label>
          <input type="text" name="offeredAssetType" id="offeredAssetType" value={formData.offeredAssetType} onChange={handleChange} required className={inputStyles} />
        </div>
        <div>
          <label htmlFor="offeredAssetAmount" className={labelStyles}>Amount</label>
          <input type="number" name="offeredAssetAmount" id="offeredAssetAmount" value={formData.offeredAssetAmount} onChange={handleChange} required className={inputStyles} placeholder="100" />
        </div>
      </div>

      <div className="space-y-4 p-2 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
        <h4 className="font-semibold text-brand-orange">You Request</h4>
        <div>
          <label htmlFor="requestedAssetType" className={labelStyles}>Asset Type</label>
          <input type="text" name="requestedAssetType" id="requestedAssetType" value={formData.requestedAssetType} onChange={handleChange} required className={inputStyles} placeholder="0x...::cool_nft::CoolNFT"/>
        </div>
        <div>
          <label htmlFor="requestedAssetAmount" className={labelStyles}>Amount</label>
          <input type="number" name="requestedAssetAmount" id="requestedAssetAmount" value={formData.requestedAssetAmount} onChange={handleChange} required className={inputStyles} placeholder="1" />
        </div>
      </div>
    </div>

    <div>
      <label htmlFor="counterparty" className={labelStyles}>Counterparty Address</label>
      <input type="text" name="counterparty" id="counterparty" value={formData.counterparty} onChange={handleChange} required className={inputStyles} />
    </div>
        
    <div>
      <label htmlFor="expiresInDays" className={labelStyles}>Expires in (days)</label>
      <input type="number" name="expiresInDays" id="expiresInDays" value={formData.expiresInDays} onChange={handleChange} required className={inputStyles} />
    </div>

    {error && <p className="text-sm text-red-500">{error}</p>}
        
    <div className="flex flex-col sm:flex-row justify-end pt-4 mt-4 border-t border-gray-200 dark:border-gray-700 gap-2">
      <Button type="submit" isLoading={isLoading} size="lg">
        Create & Lock Assets
      </Button>
    </div>
    </form>
  </Card>
  );
};

export default CreateEscrow;