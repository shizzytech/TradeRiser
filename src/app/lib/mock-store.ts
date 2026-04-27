import { Transaction, Rates } from '@/app/types/trade';

// Note: In a real app, this would be a database. 
// For this demo, we use a simple in-memory store for the current session.
let transactions: Transaction[] = [];

export const mockRates: Rates = {
  buy: 1650,
  sell: 1640,
  lastUpdated: new Date().toISOString()
};

export const addTransaction = (tx: Transaction) => {
  transactions = [tx, ...transactions];
};

export const getTransactions = () => transactions;

export const updateTransactionStatus = (id: string, status: Transaction['status'], extra?: Partial<Transaction>) => {
  transactions = transactions.map(tx => 
    tx.id === id ? { ...tx, status, ...extra } : tx
  );
};

export const getTransactionById = (id: string) => transactions.find(tx => tx.id === id);