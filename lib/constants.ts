export const CONTRACTS = {
  USDC: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', // Base USDC
  WETH: '0x4200000000000000000000000000000000000006', // Base WETH
  RECEIPT_TOKEN: '0x0000000000000000000000000000000000000000', // To be deployed
} as const;

export const CHAIN_CONFIG = {
  chainId: 8453, // Base mainnet
  name: 'Base',
  rpcUrl: 'https://mainnet.base.org',
  blockExplorer: 'https://basescan.org',
} as const;

export const APP_CONFIG = {
  depositAmount: 10, // USD
  receiptTokenSymbol: 'STRM',
  receiptTokenName: 'StreamStake Receipt Token',
  maxSlippage: 0.5, // 0.5%
} as const;

export const UI_CONFIG = {
  animations: {
    duration: {
      fast: 100,
      base: 200,
      slow: 400,
    },
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
} as const;
