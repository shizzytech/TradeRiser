"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Transaction } from '@/app/types/trade';
import { getTransactions } from '@/app/lib/mock-store';
import { ArrowUpRight, ArrowDownLeft, Clock, CheckCircle, AlertTriangle, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    // In production, fetch from server
    setTransactions(getTransactions());
  }, []);

  const getStatusBadge = (status: Transaction['status']) => {
    switch (status) {
      case 'COMPLETED':
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-green-200 flex w-fit gap-1"><CheckCircle className="h-3 w-3" /> Completed</Badge>;
      case 'PROCESSING':
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200 flex w-fit gap-1"><Clock className="h-3 w-3" /> Processing</Badge>;
      case 'WAITING_FOR_PAYMENT':
        return <Badge variant="outline" className="text-amber-600 border-amber-200 flex w-fit gap-1"><Clock className="h-3 w-3" /> Waiting</Badge>;
      case 'FLAGGED':
        return <Badge variant="destructive" className="flex w-fit gap-1"><AlertTriangle className="h-3 w-3" /> Flagged</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const filtered = transactions.filter(tx => 
    tx.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline text-primary">My Activity</h1>
          <p className="text-muted-foreground">Track and manage your USDT trades.</p>
        </div>

        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search Order ID..." 
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-6">
        {filtered.length === 0 ? (
          <Card className="text-center py-20 border-dashed bg-muted/20">
            <CardContent>
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold">No transactions found</h3>
              <p className="text-muted-foreground mb-6">You haven't started any trades yet.</p>
              <div className="flex justify-center gap-4">
                <a href="/buy" className="text-primary font-bold hover:underline">Buy USDT</a>
                <span className="text-muted-foreground">|</span>
                <a href="/sell" className="text-primary font-bold hover:underline">Sell USDT</a>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="shadow-lg border-primary/5">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Type</TableHead>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Value (NGN)</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((tx) => (
                    <TableRow key={tx.id} className="hover:bg-muted/20 transition-colors">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={cn(
                            "p-2 rounded-lg text-white",
                            tx.type === 'BUY' ? "bg-primary" : "bg-secondary text-primary"
                          )}>
                            {tx.type === 'BUY' ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                          </div>
                          <span className="font-bold">{tx.type}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-xs">{tx.id}</TableCell>
                      <TableCell className="font-bold">{tx.amountUsdt.toLocaleString()} USDT</TableCell>
                      <TableCell>₦{tx.amountNgn.toLocaleString()}</TableCell>
                      <TableCell>{getStatusBadge(tx.status)}</TableCell>
                      <TableCell className="text-right text-xs text-muted-foreground">
                        {new Date(tx.createdAt).toLocaleDateString()}<br />
                        {new Date(tx.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

import { cn } from '@/lib/utils';