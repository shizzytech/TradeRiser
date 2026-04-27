"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Landmark, Upload, Info, CheckCircle2, Shield, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { initiateBuy, submitBuyProof } from '@/app/actions/trade-actions';
import { Transaction } from '@/app/types/trade';
import { Badge } from '@/components/ui/badge';

export default function BuyPage() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [amountNgn, setAmountNgn] = useState('');
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [senderName, setSenderName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [receiptImage, setReceiptImage] = useState<string | null>(null);

  const handleInitiate = async () => {
    if (!amountNgn || Number(amountNgn) < 50000) {
      toast({ variant: 'destructive', title: 'Invalid Amount', description: 'Minimum buy amount is ₦50,000.' });
      return;
    }

    setIsSubmitting(true);
    const tx = await initiateBuy(Number(amountNgn));
    setTransaction(tx);
    setStep(2);
    setIsSubmitting(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReceiptImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitProof = async () => {
    if (!receiptImage || !senderName) {
      toast({ variant: 'destructive', title: 'Missing Information', description: 'Please upload a receipt and enter the sender name.' });
      return;
    }

    setIsVerifying(true);
    const result = await submitBuyProof(transaction!.id, receiptImage, senderName);
    setIsVerifying(false);

    if (result.success) {
      setStep(3);
      toast({ title: 'Proof Submitted', description: 'Our AI is verifying your payment proof.' });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: 'Could not submit proof. Please try again.' });
    }
  };

  if (step === 1) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <Card className="shadow-2xl border-primary/5">
          <CardHeader className="space-y-1">
            <div className="flex items-center gap-2 text-primary mb-2">
              <ArrowLeft className="h-6 w-6" />
              <span className="font-bold uppercase tracking-widest text-xs">Buy USDT</span>
            </div>
            <CardTitle className="text-2xl font-headline">Buy USDT with NGN</CardTitle>
            <CardDescription>Enter the amount you wish to spend in Naira.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (NGN)</Label>
              <div className="relative">
                <Input 
                  id="amount" 
                  placeholder="e.g. 500000" 
                  type="number"
                  value={amountNgn}
                  onChange={(e) => setAmountNgn(e.target.value)}
                  className="pl-8 h-12 text-lg"
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground">₦</div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                You will receive approximately: <span className="text-primary font-bold">{(Number(amountNgn) / 1650).toFixed(2)} USDT</span>
              </p>
            </div>

            <div className="bg-primary/5 p-4 rounded-xl border border-primary/20 flex gap-3">
              <Info className="h-5 w-5 text-primary shrink-0" />
              <div className="text-xs text-muted-foreground">
                <p className="font-bold text-primary mb-1 uppercase">Direct Platform Trade</p>
                No third parties. Trade Riser acts as the counterparty. Once payment is confirmed, USDT is released directly from our hot wallet.
              </div>
            </div>

            <Button className="w-full h-12 text-lg font-bold" onClick={handleInitiate} disabled={isSubmitting}>
              {isSubmitting ? "Processing..." : "Continue to Payment"}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <Card className="shadow-2xl border-primary/5">
          <CardHeader>
            <div className="flex justify-between items-start mb-2">
              <CardTitle className="text-2xl font-headline">Step 2: Transfer Funds</CardTitle>
              <Badge variant="secondary" className="bg-secondary text-primary">Pending Payment</Badge>
            </div>
            <CardDescription>Transfer ₦{Number(amountNgn).toLocaleString()} to the account below.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="bg-muted p-6 rounded-2xl space-y-4 border shadow-sm">
              <div className="grid grid-cols-2 gap-y-4 text-sm">
                <div className="text-muted-foreground">Bank Name</div>
                <div className="font-bold text-right">Trade Riser Bank (Mock)</div>
                <div className="text-muted-foreground">Account Number</div>
                <div className="font-bold text-right font-mono text-primary">1234567890</div>
                <div className="text-muted-foreground">Account Name</div>
                <div className="font-bold text-right">Trade Riser OTC Services</div>
                <div className="text-muted-foreground">Transaction ID</div>
                <div className="font-bold text-right text-xs">{transaction?.id}</div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Upload Payment Proof</h4>
              
              <div className="space-y-2">
                <Label htmlFor="sender">Sender Account Name</Label>
                <Input 
                  id="sender" 
                  placeholder="Full name used for transfer" 
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                />
              </div>

              <div className="border-2 border-dashed rounded-xl p-8 text-center bg-muted/20 hover:bg-muted/40 transition-colors relative cursor-pointer">
                <input 
                  type="file" 
                  className="absolute inset-0 opacity-0 cursor-pointer" 
                  accept="image/*"
                  onChange={handleFileChange}
                />
                {receiptImage ? (
                  <div className="space-y-2">
                    <CheckCircle2 className="h-10 w-10 text-secondary mx-auto" />
                    <p className="text-sm font-bold">Receipt Selected</p>
                    <p className="text-xs text-muted-foreground">Click to change file</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Upload className="h-10 w-10 text-primary/40 mx-auto" />
                    <p className="text-sm font-bold">Select Receipt Screenshot</p>
                    <p className="text-xs text-muted-foreground">Only PNG or JPG accepted</p>
                  </div>
                )}
              </div>
            </div>

            <Button 
              className="w-full h-12 text-lg font-bold" 
              onClick={handleSubmitProof} 
              disabled={isVerifying || !receiptImage || !senderName}
            >
              {isVerifying ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  AI Verifying Proof...
                </>
              ) : "Submit Proof & Buy USDT"}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <Card className="shadow-2xl border-primary/5 text-center py-12">
        <CardContent className="space-y-6">
          <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center mx-auto">
            <Shield className="h-10 w-10 text-primary" />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline">Proof Submitted!</h2>
            <p className="text-muted-foreground max-w-xs mx-auto">
              Our AI and admins are now reviewing your payment. USDT will be sent to your wallet within 5-10 minutes.
            </p>
          </div>
          <div className="pt-6 flex flex-col gap-3">
            <Button asChild>
              <a href="/dashboard">View Transaction Details</a>
            </Button>
            <Button variant="ghost" asChild>
              <a href="/">Back to Home</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}