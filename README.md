# StreamStake - Base Mini App

StreamStake is a decentralized application on Base that allows users to deposit funds and instantly receive tokenized ERC-20 receipts that are tradable on DEXs.

## Features

- **Instant ERC-20 Receipt Minting**: Deposit $10 (USDC or ETH) and receive tradable receipt tokens
- **Multi-Asset Support**: Accept both USDC and ETH deposits with automatic WETH wrapping
- **Wallet Integration**: Seamless connection with Base Wallet and other popular wallets
- **DEX Trading**: Receipt tokens are immediately tradable on decentralized exchanges
- **Mobile-First Design**: Optimized for Base App and mobile experiences

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Base wallet or compatible Web3 wallet

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd streamstake
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your OnchainKit API key:
```
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture

### Tech Stack

- **Frontend**: Next.js 15 with App Router
- **Blockchain**: Base network (Ethereum L2)
- **Wallet Integration**: MiniKit + OnchainKit
- **Styling**: Tailwind CSS
- **TypeScript**: Full type safety

### Key Components

- `DepositInterface`: Main deposit and minting interface
- `ConnectWalletButton`: Wallet connection management
- `DepositForm`: Deposit amount and token selection
- `TokenDisplay`: Receipt token balance display
- `SuccessModal`: Transaction success notification
- `TransactionStatusIndicator`: Real-time transaction status

### Smart Contract Integration

The app integrates with:
- USDC contract on Base for stablecoin deposits
- WETH contract for ETH wrapping
- Custom ERC-20 receipt token contract (to be deployed)
- Uniswap V3 for DEX trading capabilities

## Usage

1. **Connect Wallet**: Click "Connect Wallet" to connect your Base wallet
2. **Select Asset**: Choose between USDC or ETH for your deposit
3. **Enter Amount**: Input your deposit amount (minimum $10)
4. **Confirm Deposit**: Review and confirm the transaction
5. **Receive Receipts**: Get your tradable ERC-20 receipt tokens instantly
6. **Trade on DEX**: Use the receipt tokens on decentralized exchanges

## Development

### Project Structure

```
streamstake/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── providers.tsx      # MiniKit & OnchainKit providers
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx
│   ├── DepositInterface.tsx
│   ├── DepositForm.tsx
│   ├── TokenDisplay.tsx
│   └── ...
├── lib/                   # Utilities and types
│   ├── types.ts
│   ├── constants.ts
│   └── utils.ts
└── public/               # Static assets
```

### Key Features Implementation

1. **Deposit Flow**: Users deposit USDC/ETH → Smart contract mints receipt tokens
2. **Price Feeds**: Chainlink integration for accurate ETH/USD conversion
3. **Transaction Handling**: Real-time status updates and error handling
4. **Mobile Optimization**: Responsive design for Base App integration

## Deployment

### Environment Setup

1. Set up production environment variables
2. Configure OnchainKit API key
3. Deploy smart contracts to Base network
4. Update contract addresses in constants

### Build and Deploy

```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the repository
- Check the Base documentation: https://docs.base.org
- OnchainKit documentation: https://onchainkit.xyz
