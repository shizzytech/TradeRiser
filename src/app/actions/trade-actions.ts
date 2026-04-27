"use server";

import { v4 as uuidv4 } from 'uuid';
import { Transaction, TransactionStatus } from '@/app/types/trade';
import { verifyPaymentProof } from '@/ai/flows/ai-payment-proof-verification';
import { addTransaction, mockRates, updateTransactionStatus } from '@/app/lib/mock-store';

export async function initiateSell(amountUsdt: number, bankDetails: { number: string, bank: string, name: string }) {
  const amountNgn = amountUsdt * mockRates.sell;
  const tx: Transaction = {
    id: `TX-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
    type: 'SELL',
    amountUsdt,
    amountNgn,
    rate: mockRates.sell,
    status: 'WAITING_FOR_PAYMENT',
    bankAccount: bankDetails,
    walletAddress: `TRC20_${Math.random().toString(36).substring(2, 15)}`, // Unique TRC20 address per TX
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
  };

  addTransaction(tx);
  return tx;
}

export async function initiateBuy(amountNgn: number) {
  const amountUsdt = amountNgn / mockRates.buy;
  const tx: Transaction = {
    id: `TX-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
    type: 'BUY',
    amountUsdt,
    amountNgn,
    rate: mockRates.buy,
    status: 'WAITING_FOR_PAYMENT',
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
  };

  addTransaction(tx);
  return tx;
}

export async function submitBuyProof(txId: string, base64Image: string, expectedSenderName: string) {
  // In a real app, find the transaction from DB
  // For MVP demo, we assume the transaction exists and has the right data
  const amountNgn = 500000; // Mock expected amount for verification
  
  try {
    const result = await verifyPaymentProof({
      receiptImage: base64Image,
      expectedAmountNgn: amountNgn,
      expectedSenderName: expectedSenderName,
    });

    const status: TransactionStatus = result.verificationStatus === 'VERIFIED' ? 'PROCESSING' : 'FLAGGED';
    
    updateTransactionStatus(txId, status, {
      proofUrl: base64Image,
      anomalies: result.anomalies,
      reason: result.reason
    });

    return { success: true, result };
  } catch (error) {
    console.error("AI Verification failed", error);
    return { success: false, error: "Verification system busy" };
  }
}