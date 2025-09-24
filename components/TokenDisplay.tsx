'use client';

import { Coins } from 'lucide-react';

interface TokenDisplayProps {
  balance: string;
  variant?: 'small' | 'large';
}

export function TokenDisplay({ balance, variant = 'large' }: TokenDisplayProps) {
  const isLarge = variant === 'large';
  
  return (
    <div className={`card ${isLarge ? '' : 'p-4'}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`bg-accent/20 rounded-full p-2 ${isLarge ? 'w-12 h-12' : 'w-8 h-8'}`}>
            <Coins className={`text-accent ${isLarge ? 'w-8 h-8' : 'w-4 h-4'}`} />
          </div>
          <div>
            <h3 className={`font-semibold ${isLarge ? 'text-lg' : 'text-sm'}`}>
              STRM Receipt Tokens
            </h3>
            <p className={`text-muted ${isLarge ? 'text-sm' : 'text-xs'}`}>
              Tradable on DEX
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <div className={`font-bold text-accent ${isLarge ? 'text-xl' : 'text-lg'}`}>
            {balance}
          </div>
          <div className={`text-muted ${isLarge ? 'text-sm' : 'text-xs'}`}>
            STRM
          </div>
        </div>
      </div>
      
      {isLarge && (
        <div className="mt-4 pt-4 border-t border-border">
          <button className="btn-secondary w-full">
            Trade on DEX
          </button>
        </div>
      )}
    </div>
  );
}
