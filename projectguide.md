# ENS Subname Identity Platform - Project Guide

A comprehensive Web3 Gmail-like application built on Sepolia testnet with ENS subname registration and XMTP messaging.

## 🚀 Overview

This project is a full-stack decentralized application (dApp) that enables users to:
- Register ENS subnames (e.g., `username.mail.eth`)
- Create and manage Web3 profiles
- Send wallet-to-wallet messages using XMTP protocol
- View public profiles on ENS Limo

## 🛠 Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS v4** - Utility-first CSS framework
- **Framer Motion** - Animation library for smooth transitions
- **Lucide React** - Beautiful icon library

### Web3 Integration
- **RainbowKit** - Wallet connection UI
- **wagmi** - React hooks for Ethereum
- **viem** - TypeScript interface for Ethereum
- **XMTP** - Decentralized messaging protocol

### Blockchain
- **Sepolia Testnet** - Ethereum test network
- **ENS (Ethereum Name Service)** - Decentralized naming system
- **Custom Subname Registrar** - Smart contract for subname registration

## 📁 Project Structure

```
ens-subname-platform/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── dashboard/          # User dashboard
│   │   ├── inbox/              # XMTP messaging interface
│   │   ├── profile/            # User profile management
│   │   ├── register/           # Subname registration
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Landing page
│   ├── components/             # Reusable UI components
│   │   ├── ui/                 # Base UI components
│   │   └── Navigation.tsx      # Main navigation
│   ├── contracts/              # Smart contracts
│   │   └── SubnameRegistrar.sol
│   ├── hooks/                  # Custom React hooks
│   ├── lib/                    # Utility libraries
│   │   ├── ens.ts              # ENS utilities
│   │   ├── providers.tsx       # Web3 providers
│   │   ├── utils.ts            # General utilities
│   │   ├── web3.ts             # Web3 configuration
│   │   └── xmtp.ts             # XMTP service
│   └── types/                  # TypeScript type definitions
├── public/                     # Static assets
├── .env.example                # Environment variables template
├── package.json                # Dependencies and scripts
├── tailwind.config.ts          # Tailwind configuration
└── tsconfig.json               # TypeScript configuration
```

## 🔧 Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- MetaMask or compatible Web3 wallet
- Sepolia testnet ETH (get from faucets)

### 1. Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd ens-subname-platform

# Install dependencies
npm install
```

### 2. Environment Configuration

Create a `.env.local` file in the root directory:

```env
# Blockchain Configuration
NEXT_PUBLIC_SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=YOUR_WALLET_CONNECT_PROJECT_ID

# ENS Configuration
NEXT_PUBLIC_ENS_REGISTRY_ADDRESS=0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e
NEXT_PUBLIC_ENS_RESOLVER_ADDRESS=0x8FADE66B79cC9f707aB26799354482EB93a5B7dD
NEXT_PUBLIC_SUBNAME_REGISTRAR_ADDRESS=YOUR_DEPLOYED_REGISTRAR_ADDRESS

# XMTP Configuration
NEXT_PUBLIC_XMTP_ENV=production

# Application Configuration
NEXT_PUBLIC_APP_NAME=ENS Subname Platform
NEXT_PUBLIC_APP_DOMAIN=mail.eth
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 3. Required API Keys

#### Infura Project ID
1. Visit [Infura](https://infura.io/)
2. Create a new project
3. Copy the Project ID for Sepolia endpoint

#### WalletConnect Project ID
1. Visit [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Create a new project
3. Copy the Project ID

### 4. Smart Contract Deployment

Deploy the SubnameRegistrar contract to Sepolia:

```solidity
// Use Remix IDE or Hardhat to deploy
// Contract located at: src/contracts/SubnameRegistrar.sol
```

Required constructor parameters:
- `_ens`: `0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e` (ENS Registry on Sepolia)
- `_resolver`: `0x8FADE66B79cC9f707aB26799354482EB93a5B7dD` (Public Resolver on Sepolia)
- `_parentNode`: The namehash of your parent domain (e.g., `mail.eth`)

### 5. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 🌐 Core Features

### 1. Landing Page
- Animated hero section with gradient backgrounds
- Feature highlights in glassmorphism cards
- Responsive design with mobile-first approach
- Call-to-action buttons for registration and dashboard

### 2. Subname Registration
- Real-time availability checking
- Input validation and error handling
- MetaMask integration for transactions
- Success animations and transaction tracking
- Automatic redirect to dashboard after registration

### 3. Dashboard
- User overview with wallet address and subname
- Statistics display (messages, conversations, profile status)
- Quick action cards for inbox and profile
- ENS Limo integration for public profile viewing

### 4. XMTP Inbox
- Wallet-to-wallet messaging
- Real-time conversation list
- Mobile-responsive chat interface
- Message history and timestamps
- New conversation creation

### 5. Profile Management
- ENS profile editing (bio, social links, contact info)
- Public profile preview
- ENS Limo integration
- Social media links (Twitter, GitHub, website)

## 🎨 Design System

### Color Palette
- **Background**: Dark theme with deep blues
- **Primary**: Blue gradient (`#3b82f6` to `#8b5cf6`)
- **Glassmorphism**: Semi-transparent cards with backdrop blur
- **Text**: High contrast for accessibility

### Typography
- **Primary Font**: Inter (Google Fonts)
- **Monospace**: JetBrains Mono
- **Responsive scaling**: Mobile-first approach

### Animations
- **Framer Motion**: Smooth page transitions
- **Hover Effects**: Button glows and card lifts
- **Loading States**: Spinners and skeleton screens
- **Success States**: Checkmarks and celebrations

## 🔗 ENS + XMTP Workflow

### ENS Subname Registration
1. User connects wallet (MetaMask)
2. User enters desired subname
3. System checks availability via ENS registry
4. User pays registration fee in ETH
5. Smart contract creates subnode in ENS
6. User can now use `username.mail.eth`

### XMTP Messaging
1. User connects wallet to initialize XMTP client
2. System creates XMTP identity tied to wallet
3. User can message any Ethereum address
4. Messages are encrypted and stored on XMTP network
5. Real-time message streaming for active conversations

### ENS Limo Integration
- Public profiles accessible at `username.mail.eth.limo`
- Displays ENS records (avatar, bio, social links)
- No wallet connection required for viewing
- SEO-friendly public profiles

## 🚀 Deployment

### Vercel Deployment (Recommended)

1. **Prepare for deployment:**
```bash
npm run build
```

2. **Deploy to Vercel:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

3. **Environment Variables:**
Add all environment variables in Vercel dashboard under Project Settings > Environment Variables.

### Alternative Deployment Options

#### Netlify
```bash
npm run build
# Upload dist folder to Netlify
```

#### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🧪 Testing

### Local Testing
```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Sepolia Testnet Testing
1. Get Sepolia ETH from faucets:
   - [Sepolia Faucet](https://sepoliafaucet.com/)
   - [Alchemy Faucet](https://sepoliafaucet.com/)

2. Test wallet connection with MetaMask
3. Test subname registration (costs ~0.001 ETH)
4. Test XMTP messaging between different wallets
5. Verify ENS Limo profile display

## 🔧 Troubleshooting

### Common Issues

#### 1. Wallet Connection Issues
- Ensure MetaMask is installed and unlocked
- Switch to Sepolia testnet in MetaMask
- Clear browser cache and cookies

#### 2. XMTP Initialization Fails
- Check wallet connection
- Ensure sufficient ETH for gas fees
- Try refreshing the page

#### 3. ENS Resolution Issues
- Verify contract addresses in environment variables
- Check Sepolia RPC endpoint connectivity
- Ensure subname registrar is properly deployed

#### 4. Build Errors
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npm run type-check`
- Verify all environment variables are set

### Debug Mode
Enable debug logging by adding to `.env.local`:
```env
NEXT_PUBLIC_DEBUG=true
```

## 📚 Additional Resources

### Documentation
- [ENS Documentation](https://docs.ens.domains/)
- [XMTP Documentation](https://xmtp.org/docs/)
- [RainbowKit Documentation](https://rainbowkit.com/)
- [wagmi Documentation](https://wagmi.sh/)

### Useful Links
- [Sepolia Etherscan](https://sepolia.etherscan.io/)
- [ENS Limo](https://ens.limo/)
- [XMTP Explorer](https://explorer.xmtp.com/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- ENS team for the decentralized naming system
- XMTP team for the messaging protocol
- RainbowKit team for the wallet connection UI
- Vercel team for the deployment platform

---

**Built with ❤️ for the Web3 community**
