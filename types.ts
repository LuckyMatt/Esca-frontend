
export enum EscrowStatus {
  ACTIVE = 'Active',
  COMPLETED = 'Completed',
  CANCELED = 'Canceled',
  AWAITING_APPROVAL = 'Awaiting Approval'
}

export interface Asset {
  type: string;
  amount: number;
}

export interface Escrow {
  id: string;
  creator: string;
  counterparty: string;
  assetOffered: Asset;
  assetRequested: Asset;
  status: EscrowStatus;
  createdAt: string;
  expiresAt: string;
}

export interface NewEscrow {
  counterparty: string;
  assetOffered: Asset;
  assetRequested: Asset;
  expiresInDays: number;
}
