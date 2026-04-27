"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RefreshCcw, TrendingUp, TrendingDown } from 'lucide-react';
import { mockRates } from '@/app/lib/mock-store';

export function RateDisplay() {
  const [rates, setRates] = useState(mockRates);
  const [isLoading, setIsLoading] = useState(false);

  const refreshRates = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setRates({
        ...mockRates,
        buy: mockRates.buy + (Math.random() * 4 - 2),
        sell: mockRates.sell + (Math.random() * 4 - 2),
        lastUpdated: new Date().toISOString()
      });
      setIsLoading(false);
    }, 800);
  };

  useEffect(() => {
    const interval = setInterval(refreshRates, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="overflow-hidden border-2 border-primary/10 shadow-lg hover:border-primary/30 transition-all">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">You Buy at</p>
              <h3 className="text-3xl font-bold mt-1 text-primary">₦{rates.buy.toLocaleString()}</h3>
            </div>
            <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground hover:bg-secondary/30">
              <TrendingUp className="h-3 w-3 mr-1" /> Best Rate
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">Per 1 USDT</p>
        </CardContent>
      </Card>

      <Card className="overflow-hidden border-2 border-primary/10 shadow-lg hover:border-primary/30 transition-all">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">You Sell at</p>
              <h3 className="text-3xl font-bold mt-1 text-primary">₦{rates.sell.toLocaleString()}</h3>
            </div>
            <Badge variant="outline" className="text-muted-foreground">
              <RefreshCcw className={cn("h-3 w-3 mr-1", isLoading && "animate-spin")} /> Real-time
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">Per 1 USDT</p>
        </CardContent>
      </Card>
    </div>
  );
}

import { cn } from '@/lib/utils';