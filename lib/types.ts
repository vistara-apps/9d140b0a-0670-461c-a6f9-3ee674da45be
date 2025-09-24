export interface User {
  id: string;
  walletAddress: string;
  depositHistory: Deposit[];
  receiptTokenBalance: string;
}

export interface Deposit {
  depositId: string;
  userAddress: string;
  amount: string;
  tokenType: 'USDC' | 'ETH';
  transactionHash: string;
  mintedReceiptTokenId: string;
  timestamp: number;
}

export interface ReceiptToken {
  tokenId: string;
  symbol: string;
  name: string;
  totalSupply: string;
  ownerAddress: string;
  contractAddress: string;
}

export interface PriceData {
  ethUsd: number;
  usdcUsd: number;
  lastUpdated: number;
}

export interface TransactionStatus {
  hash: string;
  status: 'pending' | 'success' | 'failed';
  confirmations: number;
  gasUsed?: string;
  effectiveGasPrice?: string;
}
