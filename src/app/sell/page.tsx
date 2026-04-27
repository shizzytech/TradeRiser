"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { ArrowRight, Wallet, CheckCircle2, Clock, Copy, Landmark } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { initiateSell } from '@/app/actions/trade-actions';
import { Transaction } from '@/app/types/trade';
import { Badge } from '@/components/ui/badge';

export default function SellPage() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState('');
  const [bankDetails, setBankDetails] = useState({ number: '', bank: '', name: '' });
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInitiate = async () => {
    if (!amount || Number(amount) <= 0) {
      toast({ variant: 'destructive', title: 'Invalid Amount', description: 'Please enter a valid USDT amount.' });
      return;
    }
    if (!bankDetails.number || !bankDetails.bank || !bankDetails.name) {
      toast({ variant: 'destructive', title: 'Missing Info', description: 'Please complete all bank details.' });
      return;
    }

    setIsSubmitting(true);
    const tx = await initiateSell(Number(amount), bankDetails);
    setTransaction(tx);
    setStep(2);
    setIsSubmitting(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copied!', description: 'Address copied to clipboard.' });
  };

  if (step === 1) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <Card className="shadow-2xl border-primary/5">
          <CardHeader className="space-y-1">
            <div className="flex items-center gap-2 text-primary mb-2">
              <ArrowRight className="h-6 w-6" />
              <span className="font-bold uppercase tracking-widest text-xs">Sell USDT</span>
            </div>
            <CardTitle className="text-2xl font-headline">How much do you want to sell?</CardTitle>
            <CardDescription>Enter the amount and where you want to receive your NGN.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (USDT)</Label>
              <div className="relative">
                <Input 
                  id="amount" 
                  placeholder="e.g. 500" 
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-4 h-12 text-lg"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground">USDT</div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                You will receive approximately: <span className="text-primary font-bold">₦{(Number(amount) * 1640).toLocaleString()}</span>
              </p>
            </div>

            <div className="space-y-4 border-t pt-6">
              <h4 className="font-semibold flex items-center gap-2"><Landmark className="h-4 w-4" /> Destination Bank Account</h4>
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bank">Bank Name</Label>
                  <Input 
                    id="bank" 
                    placeholder="e.g. Access Bank" 
                    value={bankDetails.bank}
                    onChange={(e) => setBankDetails({...bankDetails, bank: e.target.value})}
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="acc-num">Account Number</Label>
                    <Input 
                      id="acc-num" 
                      placeholder="0123456789" 
                      value={bankDetails.number}
                      onChange={(e) => setBankDetails({...bankDetails, number: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="acc-name">Account Name</Label>
                    <Input 
                      id="acc-name" 
                      placeholder="John Doe" 
                      value={bankDetails.name}
                      onChange={(e) => setBankDetails({...bankDetails, name: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </div>

            <Button className="w-full h-12 text-lg font-bold" onClick={handleInitiate} disabled={isSubmitting}>
              {isSubmitting ? "Generating Address..." : "Continue to Deposit"}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <Card className="shadow-2xl border-primary/5">
        <CardHeader className="text-center pb-2">
          <Badge variant="outline" className="w-fit mx-auto mb-4 border-primary text-primary">
            <Clock className="h-3 w-3 mr-1" /> Order Expires in 15:00
          </Badge>
          <CardTitle className="text-3xl font-headline text-primary">Deposit USDT</CardTitle>
          <CardDescription>Send exactly <span className="font-bold text-foreground">{transaction?.amountUsdt} USDT</span> to the address below.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 py-6">
          <div className="bg-muted/50 p-6 rounded-2xl border border-dashed flex flex-col items-center gap-4">
            <div className="p-4 bg-white rounded-xl shadow-inner border">
              {/* This would be a real QR code in production */}
              <div className="w-48 h-48 bg-slate-200 flex items-center justify-center rounded overflow-hidden">
                <Wallet className="h-24 w-24 text-primary/20" />
              </div>
            </div>
            <div className="w-full text-center">
              <p className="text-xs font-bold text-muted-foreground uppercase mb-2">TRC20 Wallet Address</p>
              <div className="flex items-center gap-2 bg-white p-3 rounded-lg border shadow-sm">
                <code className="text-xs md:text-sm font-mono flex-1 break-all text-primary">{transaction?.walletAddress}</code>
                <Button variant="ghost" size="icon" className="shrink-0" onClick={() => copyToClipboard(transaction?.walletAddress || '')}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Order ID</span>
              <span className="font-bold">{transaction?.id}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Network</span>
              <Badge variant="secondary" className="font-bold">TRON (TRC20)</Badge>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Status</span>
              <span className="flex items-center gap-1 text-amber-500 font-bold animate-pulse">
                <Clock className="h-3 w-3" /> Waiting for payment
              </span>
            </div>
          </div>

          <div className="bg-primary/5 p-4 rounded-xl border border-primary/20 space-y-2">
            <p className="text-xs font-semibold text-primary uppercase">Important Notice</p>
            <ul className="text-xs text-muted-foreground list-disc pl-4 space-y-1">
              <li>Only send USDT via the <strong>TRC20 network</strong>.</li>
              <li>Your NGN will be sent automatically to <strong>{transaction?.bankAccount?.bank}</strong> once the transaction is confirmed on the blockchain.</li>
              <li>This address is unique to this transaction. Do not reuse.</li>
            </ul>
          </div>

          <Button variant="outline" className="w-full" asChild>
            <a href="/dashboard">Track Status in Dashboard</a>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}