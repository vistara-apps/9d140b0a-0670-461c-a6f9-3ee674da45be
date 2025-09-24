'use client';

import { Header } from '../components/Header';
import { DepositInterface } from '../components/DepositInterface';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              StreamStake
            </h1>
            <p className="text-muted text-lg">
              Instantly Mint Tradable Receipts for Your Deposits on Base
            </p>
          </div>

          <DepositInterface />

          <div className="mt-8 text-center">
            <p className="text-sm text-muted">
              Deposit $10 and receive tradable ERC-20 receipt tokens
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

// Force dynamic rendering to avoid static generation issues with wagmi
export const dynamic = 'force-dynamic';
