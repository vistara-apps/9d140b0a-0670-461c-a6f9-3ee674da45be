'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TransactionStatusIndicator } from './TransactionStatusIndicator';
import type { DepositData } from './DepositInterface';

interface DepositFormProps {
  onSuccess: (data: DepositData) => void;
}

export function DepositForm({ onSuccess }: DepositFormProps) {
  const [amount, setAmount] = useState('10');
  const [tokenType, setTokenType] = useState<'USDC' | 'ETH'>('USDC');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showTokenSelect, setShowTokenSelect] = useState(false);

  const handleDeposit = async () => {
    setIsProcessing(true);
    
    try {
      // Simulate transaction processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const mockTxHash = '0x1234567890abcdef1234567890abcdef12345678';
      
      onSuccess({
        amount,
        tokenType,
        transactionHash: mockTxHash
      });
    } catch (error) {
      console.error('Deposit failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const getUsdValue = () => {
    if (tokenType === 'USDC') return amount;
    // Mock ETH price conversion
    const ethPrice = 2500;
    return (parseFloat(amount) * ethPrice).toFixed(2);
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-6">Deposit & Mint Receipt</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-muted mb-2">
            Amount
          </label>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="input w-full pr-20"
              placeholder="10.00"
              disabled={isProcessing}
            />
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
              <button
                onClick={() => setShowTokenSelect(!showTokenSelect)}
                className="flex items-center space-x-1 bg-surface px-3 py-1 rounded text-sm hover:bg-surface/80 transition-colors duration-200"
                disabled={isProcessing}
              >
                <span>{tokenType}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {showTokenSelect && (
                <div className="absolute top-full right-0 mt-1 bg-surface border border-border rounded-md shadow-modal z-10">
                  <button
                    onClick={() => {
                      setTokenType('USDC');
                      setShowTokenSelect(false);
                    }}
                    className="block w-full px-4 py-2 text-left hover:bg-background transition-colors duration-200"
                  >
                    USDC
                  </button>
                  <button
                    onClick={() => {
                      setTokenType('ETH');
                      setShowTokenSelect(false);
                    }}
                    className="block w-full px-4 py-2 text-left hover:bg-background transition-colors duration-200"
                  >
                    ETH
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-surface/50 rounded-md p-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted">USD Value:</span>
            <span className="text-white">${getUsdValue()}</span>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span className="text-muted">Receipt Tokens:</span>
            <span className="text-accent">{amount} STRM</span>
          </div>
        </div>

        {isProcessing && (
          <TransactionStatusIndicator status="pending" />
        )}

        <button
          onClick={handleDeposit}
          disabled={isProcessing || parseFloat(amount) < 10}
          className="btn-primary w-full"
        >
          {isProcessing ? 'Processing Deposit...' : 'Deposit $10'}
        </button>

        <p className="text-xs text-muted text-center">
          Minimum deposit: $10 • Receipt tokens are minted instantly
        </p>
      </div>
    </div>
  );
}
