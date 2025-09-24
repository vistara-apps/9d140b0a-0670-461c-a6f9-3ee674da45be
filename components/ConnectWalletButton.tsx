'use client';

import { useState, useEffect } from 'react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';

export function ConnectWalletButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Only use wagmi hooks on client side
  const { address, isConnected } = isClient ? useAccount() : { address: undefined, isConnected: false };
  const { connect, connectors } = isClient ? useConnect() : { connect: () => {}, connectors: [] };
  const { disconnect } = isClient ? useDisconnect() : { disconnect: () => {} };

  if (!isClient) {
    return (
      <button className="btn-secondary" disabled>
        Loading...
      </button>
    );
  }

  const handleConnect = async () => {
    setIsLoading(true);
    try {
      const connector = connectors[0];
      if (connector) {
        connect({ connector });
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDisconnect = () => {
    disconnect();
  };

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  if (isConnected && address) {
    return (
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2 bg-surface px-3 py-2 rounded-lg border border-border">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-sm text-white">{formatAddress(address)}</span>
        </div>
        <button
          onClick={handleDisconnect}
          className="text-sm text-muted hover:text-white transition-colors duration-200"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleConnect}
      disabled={isLoading}
      className="btn-primary text-sm"
    >
      {isLoading ? 'Connecting...' : 'Connect Wallet'}
    </button>
  );
}
