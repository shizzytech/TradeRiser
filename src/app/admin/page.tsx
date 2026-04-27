"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Transaction } from '@/app/types/trade';
import { getTransactions, updateTransactionStatus } from '@/app/lib/mock-store';
import { ShieldAlert, CheckCircle2, XCircle, Eye, AlertCircle, Database } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

export default function AdminDashboard() {
  const { toast } = useToast();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  useEffect(() => {
    setTransactions(getTransactions());
  }, []);

  const handleAction = (id: string, status: Transaction['status']) => {
    updateTransactionStatus(id, status);
    setTransactions(getTransactions());
    setSelectedTx(null);
    toast({ title: 'Success', description: `Order ${id} marked as ${status.toLowerCase()}.` });
  };

  const pendingCount = transactions.filter(t => t.status === 'PROCESSING' || t.status === 'WAITING_FOR_PAYMENT').length;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 bg-primary p-8 rounded-3xl text-white shadow-2xl overflow-hidden relative">
        <div className="relative z-10">
          <h1 className="text-4xl font-extrabold tracking-tight font-headline">Admin Oversight</h1>
          <p className="text-primary-foreground/80 mt-2">Manage liquidity and verify high-value OTC trades.</p>
        </div>
        <div className="flex gap-4 relative z-10">
          <Card className="bg-white/10 border-white/20 text-white backdrop-blur-sm">
            <CardContent className="p-4 text-center">
              <p className="text-xs uppercase tracking-widest font-bold opacity-70">Total Volume</p>
              <h3 className="text-2xl font-bold">₦2.4M</h3>
            </CardContent>
          </Card>
          <Card className="bg-white/10 border-white/20 text-white backdrop-blur-sm">
            <CardContent className="p-4 text-center">
              <p className="text-xs uppercase tracking-widest font-bold opacity-70">Pending</p>
              <h3 className="text-2xl font-bold">{pendingCount}</h3>
            </CardContent>
          </Card>
        </div>
        {/* Background Sparkle */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2"><Database className="h-5 w-5 text-primary" /> Active Trades</h2>
            <Badge variant="outline">{transactions.length} Total Records</Badge>
          </div>
          
          <ScrollArea className="h-[600px] rounded-xl border bg-white shadow-sm">
            <div className="divide-y">
              {transactions.length === 0 && (
                <div className="p-12 text-center text-muted-foreground">No trades to display.</div>
              )}
              {transactions.map((tx) => (
                <div 
                  key={tx.id} 
                  className={cn(
                    "p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-muted/10 cursor-pointer transition-colors",
                    selectedTx?.id === tx.id && "bg-primary/5 border-l-4 border-l-primary"
                  )}
                  onClick={() => setSelectedTx(tx)}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold font-mono text-sm">{tx.id}</span>
                      <Badge variant={tx.type === 'BUY' ? 'default' : 'secondary'} className="text-[10px] h-4 px-1">{tx.type}</Badge>
                      {tx.status === 'FLAGGED' && <ShieldAlert className="h-4 w-4 text-destructive" />}
                    </div>
                    <p className="text-lg font-bold">₦{tx.amountNgn.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">({tx.amountUsdt.toLocaleString()} USDT)</span></p>
                    <p className="text-xs text-muted-foreground">{new Date(tx.createdAt).toLocaleString()}</p>
                  </div>
                  
                  <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="text-right hidden md:block">
                      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Status</p>
                      <p className="text-sm font-semibold">{tx.status}</p>
                    </div>
                    <Button variant="ghost" size="icon">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        <div className="lg:col-span-1">
          {selectedTx ? (
            <Card className="sticky top-24 shadow-xl border-primary/10 overflow-hidden">
              <CardHeader className="bg-muted/50 border-b">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">Trade Details</CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedTx(null)}>Close</Button>
                </div>
                <CardDescription>Review and settle this OTC order.</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-muted-foreground">Customer Type</div>
                  <div className="font-bold text-right">{selectedTx.type === 'BUY' ? 'USDT Buyer' : 'USDT Seller'}</div>
                  <div className="text-muted-foreground">Amount (NGN)</div>
                  <div className="font-bold text-right text-primary">₦{selectedTx.amountNgn.toLocaleString()}</div>
                  <div className="text-muted-foreground">Amount (USDT)</div>
                  <div className="font-bold text-right">{selectedTx.amountUsdt.toLocaleString()} USDT</div>
                </div>

                {selectedTx.type === 'BUY' && selectedTx.proofUrl && (
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Payment Proof (AI Scanned)</p>
                    <div className="relative aspect-video bg-muted rounded-lg overflow-hidden border group">
                      <img src={selectedTx.proofUrl} className="object-cover w-full h-full opacity-50 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all" alt="Proof" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-100 group-hover:opacity-0">
                        <Badge variant="outline" className="bg-white/80 backdrop-blur-sm">Click to View Receipt</Badge>
                      </div>
                    </div>
                    {selectedTx.anomalies && selectedTx.anomalies.length > 0 && (
                      <div className="bg-destructive/10 p-3 rounded-lg border border-destructive/20">
                        <p className="text-xs font-bold text-destructive flex items-center gap-1 mb-1">
                          <AlertCircle className="h-3 w-3" /> AI Anomalies Found
                        </p>
                        <ul className="text-xs text-destructive/80 list-disc pl-4">
                          {selectedTx.anomalies.map((a, i) => <li key={i}>{a}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                <div className="pt-6 border-t space-y-3">
                  <Button 
                    className="w-full h-11 bg-green-600 hover:bg-green-700 font-bold gap-2"
                    onClick={() => handleAction(selectedTx.id, 'COMPLETED')}
                  >
                    <CheckCircle2 className="h-5 w-5" /> Confirm Settlement
                  </Button>
                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      variant="outline" 
                      className="text-destructive border-destructive/20 hover:bg-destructive/10 gap-1"
                      onClick={() => handleAction(selectedTx.id, 'CANCELLED')}
                    >
                      <XCircle className="h-4 w-4" /> Decline
                    </Button>
                    <Button 
                      variant="outline" 
                      className="text-amber-600 border-amber-200 hover:bg-amber-50 gap-1"
                      onClick={() => handleAction(selectedTx.id, 'FLAGGED')}
                    >
                      <ShieldAlert className="h-4 w-4" /> Flag
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="sticky top-24 bg-muted/20 border-dashed text-center py-20 px-6">
              <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="font-bold text-muted-foreground">Select a trade to view details</h3>
              <p className="text-xs text-muted-foreground mt-2">Pick an order from the list on the left to review its lifecycle and verification data.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

import { cn } from '@/lib/utils';