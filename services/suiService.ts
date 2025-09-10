import { TransactionBlock } from '@mysten/sui.js/transactions';
import { SuiClient } from '@mysten/sui.js/client';

const PACKAGE_ID = '0xf9a19e0d08eaccb385ebe5e6854bcb4770345ea4997a138713352915433d582e';
const MODULE = 'escrow_swap';

/**
 * Utility: Get proper asset reference (handles SUI vs. other assets)
 */
function getAssetReference(tx: TransactionBlock, typeArg: string, objId: string, amount?: number) {
  if (typeArg === '0x2::sui::SUI') {
    if (!amount) throw new Error('Amount required when offering SUI');
    const splitCoin = tx.splitCoins(tx.gas, [tx.pure(amount * 1e9)]); // SUI has 9 decimals
    return splitCoin[0];
  }
  return tx.object(objId);
}

// 1. Create Key
export async function createKey(
  keyId: string,
  typeArg: string,
  signAndExecuteTransactionBlock
) {
  const tx = new TransactionBlock();
  tx.setGasBudget(100_000_000);

  tx.moveCall({
    target: `${PACKAGE_ID}::${MODULE}::create_key`,
    typeArguments: [typeArg],
    arguments: [tx.pure(keyId)],
  });

  return await signAndExecuteTransactionBlock({ transactionBlock: tx });
}

// 2. Create Locked
export async function createLocked(
  keyId: string,
  objId: string,
  typeArg: string,
  signAndExecuteTransactionBlock,
  amount?: number
) {
  const tx = new TransactionBlock();
  tx.setGasBudget(100_000_000);

  const asset = getAssetReference(tx, typeArg, objId, amount);

  tx.moveCall({
    target: `${PACKAGE_ID}::${MODULE}::create_locked`,
    typeArguments: [typeArg],
    arguments: [tx.pure(keyId), asset],
  });

  return await signAndExecuteTransactionBlock({ transactionBlock: tx });
}

// 3. Create Vault
export async function createVault(
  keyId: string,
  lockedId: string,
  ownerExchangeKeyId: string,
  assetId: string,
  ownerAddress: string,
  typeArg: string,
  signAndExecuteTransactionBlock,
  amount?: number
) {
  const tx = new TransactionBlock();
  tx.setGasBudget(100_000_000);

  const asset = getAssetReference(tx, typeArg, assetId, amount);

  tx.moveCall({
    target: `${PACKAGE_ID}::${MODULE}::create_vault`,
    typeArguments: [typeArg],
    arguments: [
      tx.object(keyId),
      tx.object(lockedId),
      tx.pure(ownerExchangeKeyId),
      asset,
      tx.pure(ownerAddress),
    ],
  });

  return await signAndExecuteTransactionBlock({ transactionBlock: tx });
}

// 4. Create Escrow
export async function createEscrow(
  keyId: string,
  lockedId: string,
  recipientExchangeKeyId: string,
  recipientAddress: string,
  verifierAddress: string,
  typeArg: string,
  signAndExecuteTransactionBlock,
  amount?: number
) {
  const tx = new TransactionBlock();
  tx.setGasBudget(100_000_000);

  const asset = getAssetReference(tx, typeArg, lockedId, amount);

  tx.moveCall({
    target: `${PACKAGE_ID}::${MODULE}::create`,
    typeArguments: [typeArg],
    arguments: [
      tx.object(keyId),
      asset,
      tx.pure(recipientExchangeKeyId),
      tx.pure(recipientAddress),
      tx.pure(verifierAddress),
    ],
  });

  return await signAndExecuteTransactionBlock({ transactionBlock: tx });
}

// 5. Swap Escrow
export async function swapEscrow(
  ownerEscrowId: string,
  recipientEscrowId: string,
  typeArgT: string,
  typeArgU: string,
  signAndExecuteTransactionBlock
) {
  const tx = new TransactionBlock();
  tx.setGasBudget(100_000_000);

  tx.moveCall({
    target: `${PACKAGE_ID}::${MODULE}::swap`,
    typeArguments: [typeArgT, typeArgU],
    arguments: [tx.object(ownerEscrowId), tx.object(recipientEscrowId)],
  });

  return await signAndExecuteTransactionBlock({ transactionBlock: tx });
}

// 6. Return to Sender
export async function returnToSender(
  escrowId: string,
  typeArg: string,
  signAndExecuteTransactionBlock
) {
  const tx = new TransactionBlock();
  tx.setGasBudget(100_000_000);

  tx.moveCall({
    target: `${PACKAGE_ID}::${MODULE}::return_to_sender`,
    typeArguments: [typeArg],
    arguments: [tx.object(escrowId)],
  });

  return await signAndExecuteTransactionBlock({ transactionBlock: tx });
}

// 7. Check SUI Balance
export async function getSuiBalance(address: string) {
  const client = new SuiClient({ url: 'https://fullnode.testnet.sui.io:443' });
  const coins = await client.getCoins({ owner: address, coinType: '0x2::sui::SUI' });

  let total = 0;
  for (const coin of coins.data) {
    total += Number(coin.balance);
  }

  return total / 1e9; // normalize decimals
}
