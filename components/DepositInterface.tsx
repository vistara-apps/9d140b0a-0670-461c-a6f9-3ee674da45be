'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { DepositForm } from './DepositForm';
import { TokenDisplay } from './TokenDisplay';
import { SuccessModal } from './SuccessModal';

export interface DepositData {
  amount: string;
  tokenType: 'USDC' | 'ETH';
  transactionHash?: string;
}

export function DepositInterface() {
  const [isClient, setIsClient] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [depositData, setDepositData] = useState<DepositData | null>(null);
  const [receiptTokenBalance, setReceiptTokenBalance] = useState('0');

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Only use wagmi hooks on client side
  const { isConnected } = isClient ? useAccount() : { isConnected: false };

  if (!isClient) {
    return (
      <div className="card text-center">
        <h2 className="text-xl font-semibold mb-4">Loading...</h2>
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
      </div>
    );
  }

  const handleDepositSuccess = (data: DepositData) => {
    setDepositData(data);
    setReceiptTokenBalance('10.00'); // Mock receipt token balance
    setShowSuccessModal(true);
  };

  const handleCloseModal = () => {
    setShowSuccessModal(false);
  };

  if (!isConnected) {
    return (
      <div className="card text-center">
        <h2 className="text-xl font-semibold mb-4">Connect Your Wallet</h2>
        <p className="text-muted mb-6">
          Connect your wallet to start depositing and minting receipt tokens
        </p>
        <div className="w-16 h-16 bg-surface rounded-full mx-auto flex items-center justify-center">
          <svg className="w-8 h-8 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <DepositForm onSuccess={handleDepositSuccess} />
        
        {receiptTokenBalance !== '0' && (
          <TokenDisplay balance={receiptTokenBalance} />
        )}
        
        <div className="card text-center">
          <h3 className="text-lg font-semibold mb-2">Trade on DEX</h3>
          <p className="text-muted text-sm mb-4">
            Your receipt tokens are tradable on decentralized exchanges
          </p>
          <button className="btn-secondary text-sm">
            Learn How to Trade
          </button>
        </div>
      </div>

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={handleCloseModal}
        depositData={depositData}
        receiptTokenBalance={receiptTokenBalance}
      />
    </>
  );
}
