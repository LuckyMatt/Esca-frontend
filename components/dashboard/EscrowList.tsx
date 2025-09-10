import { SuiClient } from '@mysten/sui.js/client';
// ...existing code...
import React, { useState, useEffect, useCallback } from 'react';
import { useWallet } from '@suiet/wallet-kit';
import type { Escrow } from '../../types';
import { EscrowStatus } from '../../types';
// ...existing code...
import Card from '../ui/Card';
import Button from '../ui/Button';
import Spinner from '../ui/Spinner';
import { GoogleGenAI } from '@google/genai';

const SwapIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h18M16.5 3L21 7.5m0 0L16.5 12M21 7.5H3" />
    </svg>
);

const CheckCircleIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


const statusStyles: Record<EscrowStatus, string> = {
  [EscrowStatus.ACTIVE]: 'text-blue-500',
  [EscrowStatus.AWAITING_APPROVAL]: 'text-yellow-500',
  [EscrowStatus.COMPLETED]: 'text-green-500',
  [EscrowStatus.CANCELED]: 'text-red-500',
};

const Avatar: React.FC<{ src?: string }> = ({ src }) => {
    if (!src) {
        return <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse flex-shrink-0"></div>;
    }
    return <img src={src} alt="avatar" className="w-6 h-6 rounded-full object-cover flex-shrink-0" />;
};

const EscrowItem: React.FC<{ 
    escrow: Escrow; 
    currentUserAddress: string; 
    onAction: () => void;
    creatorAvatar?: string;
    counterpartyAvatar?: string;
}> = ({ escrow, currentUserAddress, onAction, creatorAvatar, counterpartyAvatar }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [isConfirmed, setIsConfirmed] = useState(false);

    const isCreator = escrow.creator === currentUserAddress;
    const isCounterparty = escrow.counterparty === currentUserAddress;

    const handleAction = async (action: (escrowId: string, userAddress: string) => Promise<any>) => {
        setIsLoading(true);
        try {
            await action(escrow.id, currentUserAddress);
            setIsConfirmed(true);
            setTimeout(() => {
                onAction(); // Trigger refresh after animation
            }, 1500);
        } catch (error) {
            console.error("Action failed:", error);
            setIsLoading(false);
        }
    };
    
    const renderActions = () => {
        switch(escrow.status) {
            case EscrowStatus.ACTIVE:
            case EscrowStatus.AWAITING_APPROVAL:
                 if (isCounterparty) {
                    // Approve Swap button removed because approveSwap is not implemented
                }
                if (isCreator) {
                    // Cancel button removed because cancelEscrow is not implemented
                }
                return null;
            default:
                return null;
        }
    };

    const formatAddress = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;
    const formatAssetType = (type: string) => type.split('::').pop() || type;
    
    return (
        <div className="relative">
            <Card className="p-6 flex flex-col justify-between h-full">
               <div>
                <div className="flex justify-between items-start">
                    <span className={`font-semibold ${statusStyles[escrow.status]}`}>{escrow.status}</span>
                    <span className="text-xs text-gray-400 dark:text-gray-500 font-mono">ID: {escrow.id.replace('escrow_', '')}</span>
                </div>
                <div className="flex items-center justify-between my-4 gap-4">
                    <div className="text-center flex-1">
                        <p className="text-sm text-brand-gray dark:text-gray-400">{isCreator ? 'You Offer' : 'They Offer'}</p>
                        <p className="font-bold text-xl text-brand-dark dark:text-white">{escrow.assetOffered.amount}</p>
                        <p className="text-sm text-brand-orange truncate font-semibold" title={escrow.assetOffered.type}>{formatAssetType(escrow.assetOffered.type)}</p>
                    </div>
                    <SwapIcon className="w-6 h-6 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                    <div className="text-center flex-1">
                        <p className="text-sm text-brand-gray dark:text-gray-400">{isCreator ? 'You Request' : 'They Request'}</p>
                        <p className="font-bold text-xl text-brand-dark dark:text-white">{escrow.assetRequested.amount}</p>
                        <p className="text-sm text-brand-orange truncate font-semibold" title={escrow.assetRequested.type}>{formatAssetType(escrow.assetRequested.type)}</p>
                    </div>
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 space-y-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="flex items-center gap-2">
                        <Avatar src={creatorAvatar} />
                        <span className="truncate font-mono"><strong>Creator:</strong> {formatAddress(escrow.creator)}</span>
                    </p>
                    <p className="flex items-center gap-2">
                        <Avatar src={counterpartyAvatar} />
                        <span className="truncate font-mono"><strong>Counter:</strong> {formatAddress(escrow.counterparty)}</span>
                    </p>
                    <p><strong>Expires:</strong> {new Date(escrow.expiresAt).toLocaleDateString()}</p>
                </div>
                </div>
                <div className="mt-6 flex justify-end">
                    {renderActions()}
                </div>
            </Card>
            {isConfirmed && (
                 <div className="absolute inset-0 bg-white/90 dark:bg-brand-dark/90 backdrop-blur-sm rounded-lg flex flex-col items-center justify-center z-20 animate-fade-in-up">
                    <CheckCircleIcon className="w-24 h-24 text-green-500" />
                    <p className="text-xl font-bold text-green-600 mt-4">Confirmed</p>
                </div>
            )}
        </div>
    );
};


const EscrowList: React.FC = () => {
  const { account } = useWallet();
  const [escrows, setEscrows] = useState<Escrow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [avatars, setAvatars] = useState<Record<string, string>>({});

  const fetchEscrows = useCallback(async () => {
    if (!account) return;
    setIsLoading(true);
    setError(null);
    try {
  // getMyEscrows is not implemented; replace with your own logic or remove this line
      // Fetch escrows owned by the user from the Sui blockchain
      async function fetchUserEscrows(address) {
        const client = new SuiClient({ url: 'https://fullnode.mainnet.sui.io:443' }); // or use testnet/devnet as needed
        // Replace the type below with your actual Escrow type, e.g., '0xPACKAGE::module::Escrow<T>'
        const ESCROW_TYPE = '0x5d0dc8c2b1782c52ee425759790ac27a89cbf3207b4aef5acfcce70fc45362c4::walscribe::escrow_swap::Escrow';
        const objects = await client.getOwnedObjects({
          owner: address,
          filter: { StructType: ESCROW_TYPE },
        });
        // Optionally fetch details for each object
        const escrows = await Promise.all(
          objects.data.map(async (obj) => {
            const details = await client.getObject({ id: obj.data.objectId, options: { showContent: true } });
            const content = details.data.content;
            const fields = content && typeof content === 'object' && 'fields' in content ? content.fields : {};
            let createdAtValue = new Date().toISOString();
            if (fields && typeof fields === 'object' && 'createdAt' in fields) {
              const val = fields.createdAt;
              if (typeof val === 'string' || typeof val === 'number') {
                createdAtValue = String(val);
              }
            }
            return {
              id: obj.data.objectId,
              ...fields,
              createdAt: createdAtValue,
            };
          })
        );
        setEscrows(escrows.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      }
      if (account?.address) {
        fetchUserEscrows(account.address);
      } else {
        setEscrows([]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch escrows.');
    } finally {
      setIsLoading(false);
    }
  }, [account]);

  useEffect(() => {
    fetchEscrows();
  }, [fetchEscrows]);

  useEffect(() => {
    if (escrows.length === 0 || !process.env.API_KEY) return;

    const generateAvatars = async () => {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const uniqueAddresses = [...new Set(escrows.flatMap(e => [e.creator, e.counterparty]))];
      const addressesToFetch = uniqueAddresses.filter(addr => !avatars[addr]);
      
      if (addressesToFetch.length === 0) return;
      
      const newAvatars: Record<string, string> = {};
      
      await Promise.all(addressesToFetch.map(async (address) => {
        try {
          const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: `A minimalist, abstract, geometric avatar representing a user profile. Use a palette of vibrant orange (#FF5C4A), dark gray (#111111), and light gray (#E8E8E8). Clean lines, vector style. Seed: ${address}`,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/png',
              aspectRatio: '1:1',
            },
          });
          const base64ImageBytes = response.generatedImages[0].image.imageBytes;
          if (base64ImageBytes) {
            const imageUrl = `data:image/png;base64,${base64ImageBytes}`;
            newAvatars[address as string] = imageUrl;
          }
        } catch (err) {
          console.error(`Failed to generate avatar for ${address}:`, err);
        }
      }));

      if(Object.keys(newAvatars).length > 0) {
        setAvatars(prev => ({ ...prev, ...newAvatars }));
      }
    };

    generateAvatars();
  }, [escrows, avatars]);

  if (isLoading) {
    return <div className="flex justify-center items-center p-8 sm:p-16"><Spinner size="lg"/></div>;
  }

  if (error) {
    return <div className="text-center text-red-500 px-2">{error}</div>;
  }

  if (escrows.length === 0) {
    return (
        <div className="w-full max-w-2xl mx-auto text-center text-brand-gray dark:text-gray-400 py-8 sm:py-16 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg px-2">
            <h3 className="text-xl font-semibold text-brand-dark dark:text-white">No Escrows Found</h3>
            <p className="mt-2">Create a new escrow to get started.</p>
        </div>
    );
  }

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {escrows.map(escrow => (
        <EscrowItem 
          key={escrow.id} 
          escrow={escrow} 
          currentUserAddress={account!.address} 
          onAction={fetchEscrows}
          creatorAvatar={avatars[escrow.creator]}
          counterpartyAvatar={avatars[escrow.counterparty]}
        />
      ))}
    </div>
  );
};

export default EscrowList;