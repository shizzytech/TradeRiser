"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Wallet, LayoutDashboard, Settings, ArrowRightLeft } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Trade', href: '/', icon: ArrowRightLeft },
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Admin', href: '/admin', icon: Settings },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-lg text-white group-hover:bg-primary/90 transition-colors">
            <Wallet className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tight font-headline text-primary">Trade Riser</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary flex items-center gap-1.5",
                pathname === item.href ? "text-primary underline underline-offset-8 decoration-2" : "text-muted-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" asChild className="hidden sm:inline-flex">
            <Link href="/dashboard">My Trades</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/">Get Started</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}