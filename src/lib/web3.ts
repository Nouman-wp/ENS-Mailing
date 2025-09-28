import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { sepolia } from 'wagmi/chains'

// Get project ID from environment or use a demo one
const projectId = process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID || 'demo-project-id-for-development'

export const config = getDefaultConfig({
  appName: process.env.NEXT_PUBLIC_APP_NAME || 'ENS Subname Platform',
  projectId: projectId,
  chains: [sepolia],
  ssr: true,
})

export const SEPOLIA_RPC_URL = process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL || 'https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID'

// Contract addresses
export const CONTRACTS = {
  ENS_REGISTRY: process.env.NEXT_PUBLIC_ENS_REGISTRY_ADDRESS || '0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e',
  ENS_RESOLVER: process.env.NEXT_PUBLIC_ENS_RESOLVER_ADDRESS || '0x8FADE66B79cC9f707aB26799354482EB93a5B7dD',
  SUBNAME_REGISTRAR: process.env.NEXT_PUBLIC_SUBNAME_REGISTRAR_ADDRESS || '',
} as const

// App configuration
export const APP_CONFIG = {
  DOMAIN: process.env.NEXT_PUBLIC_APP_DOMAIN || 'mail.eth',
  BASE_URL: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
  XMTP_ENV: process.env.NEXT_PUBLIC_XMTP_ENV || 'production',
} as const
