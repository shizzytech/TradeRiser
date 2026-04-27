export type TransactionType = 'BUY' | 'SELL';
export type TransactionStatus = 'PENDING' | 'WAITING_FOR_PAYMENT' | 'PROCESSING' | 'COMPLETED' | 'CANCELLED' | 'FLAGGED';

export interface Transaction {
  id: string;
  type: TransactionType;
  amountUsdt: number;
  amountNgn: number;
  rate: number;
  status: TransactionStatus;
  walletAddress?: string;
  bankAccount?: {
    number: string;
    bank: string;
    name: string;
  };
  createdAt: string;
  expiresAt: string;
  proofUrl?: string;
  anomalies?: string[];
  reason?: string;
}

export interface Rates {
  buy: number;
  sell: number;
  lastUpdated: string;
}