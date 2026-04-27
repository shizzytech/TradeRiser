import { Button } from '@/components/ui/button';
import { RateDisplay } from './components/rate-display';
import Link from 'next/link';
import { ArrowUpRight, ArrowDownLeft, ShieldCheck, Zap, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 bg-[#F0F3F4] overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-primary mb-6 font-headline">
              OTC USDT Trading <br /><span className="text-secondary-foreground">Made For Nigeria.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Trade Riser is your direct bridge between NGN and USDT. No third parties, no escrow disputes. Just fast, secure liquidity at your fingertips.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="h-14 px-8 text-lg font-semibold gap-2 shadow-xl hover:shadow-primary/20" asChild>
                <Link href="/buy">
                  <ArrowDownLeft className="h-5 w-5" /> Buy USDT
                </Link>
              </Button>
              <Button size="lg" variant="secondary" className="h-14 px-8 text-lg font-semibold gap-2 shadow-xl hover:shadow-secondary/20" asChild>
                <Link href="/sell">
                  <ArrowUpRight className="h-5 w-5" /> Sell USDT
                </Link>
              </Button>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <RateDisplay />
          </div>
        </div>
        
        {/* Background Decor */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-4 text-center md:text-left">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto md:mx-0">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-headline">Zero Third-Party Risk</h3>
              <p className="text-muted-foreground">
                You trade directly with Trade Riser. We provide the liquidity, eliminating the fear of p2p scammers or bad actors.
              </p>
            </div>
            
            <div className="space-y-4 text-center md:text-left">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto md:mx-0">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-headline">Instant Settlement</h3>
              <p className="text-muted-foreground">
                Sell flow is fully automated. Buy flow is backed by our AI verification for rapid USDT release.
              </p>
            </div>

            <div className="space-y-4 text-center md:text-left">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto md:mx-0">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-headline">Transparent Rates</h3>
              <p className="text-muted-foreground">
                Our rates are locked for 15 minutes once you initiate a trade, protecting you from sudden market volatility.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}