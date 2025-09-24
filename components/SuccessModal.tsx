'use client';

import { X, ExternalLink } from 'lucide-react';
import type { DepositData } from './DepositInterface';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  depositData: DepositData | null;
  receiptTokenBalance: string;
}

export function SuccessModal({ 
  isOpen, 
  onClose, 
  depositData, 
  receiptTokenBalance 
}: SuccessModalProps) {
  if (!isOpen || !depositData) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl p-6 max-w-md w-full shadow-modal animate-slide-up border border-border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">Token minted successfully</h3>
          <button
            onClick={onClose}
            className="text-muted hover:text-white transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-accent/20 rounded-xl mx-auto mb-4 flex items-center justify-center">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">📦</span>
            </div>
          </div>
          <p className="text-muted">Token minted successfully</p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">♦</span>
              </div>
              <span className="text-sm">Base wallet</span>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium">ERC 20</div>
            </div>
          </div>

          <div className="bg-surface/50 rounded-lg p-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted">TRD & Trade on DEX</span>
              <span className="text-sm font-medium">Fuel: 00</span>
            </div>
            <div className="text-xs text-muted mt-1">
              tx in • Trade on DEX
            </div>
          </div>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={onClose}
            className="btn-secondary flex-1"
          >
            Close
          </button>
          <button className="btn-primary flex-1 flex items-center justify-center space-x-2">
            <span>View on Explorer</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
