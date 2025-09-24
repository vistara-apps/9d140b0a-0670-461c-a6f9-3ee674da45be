'use client';

import { ConnectWalletButton } from './ConnectWalletButton';

export function Header() {
  return (
    <header className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="text-xl font-semibold text-white">StreamStake</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-muted hover:text-white transition-colors duration-200">
              Home
            </a>
            <a href="#" className="text-muted hover:text-white transition-colors duration-200">
              Flow
            </a>
            <a href="#" className="text-muted hover:text-white transition-colors duration-200">
              Markets
            </a>
            <a href="#" className="text-muted hover:text-white transition-colors duration-200">
              Receipts
            </a>
            <a href="#" className="text-muted hover:text-white transition-colors duration-200">
              Trade Up
            </a>
          </nav>
          
          <ConnectWalletButton />
        </div>
      </div>
    </header>
  );
}
