import { createPublicClient, http, getContract, formatEther } from 'viem'
import { sepolia } from 'viem/chains'
import { CONTRACTS, APP_CONFIG, SEPOLIA_RPC_URL } from './web3'

// Create public client for reading blockchain data
export const publicClient = createPublicClient({
  chain: sepolia,
  transport: http(SEPOLIA_RPC_URL),
})

// Subname Registrar ABI (simplified for demo)
export const SUBNAME_REGISTRAR_ABI = [
  {
    inputs: [{ name: 'subname', type: 'string' }],
    name: 'registerSubname',
    outputs: [],
    stateMutability: 'payable',
    type: 'function',
  },
  {
    inputs: [{ name: 'subname', type: 'string' }],
    name: 'isSubnameAvailable',
    outputs: [{ name: '', type: 'bool' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: 'user', type: 'address' }],
    name: 'getUserSubname',
    outputs: [{ name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'registrationFee',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      { name: 'key', type: 'string' },
      { name: 'value', type: 'string' }
    ],
    name: 'updateProfile',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
] as const

// ENS utilities
export const ensUtils = {
  // Check if a subname is available
  async isSubnameAvailable(subname: string): Promise<boolean> {
    if (!CONTRACTS.SUBNAME_REGISTRAR) {
      throw new Error('Subname registrar contract not configured')
    }

    try {
      const contract = getContract({
        address: CONTRACTS.SUBNAME_REGISTRAR as `0x${string}`,
        abi: SUBNAME_REGISTRAR_ABI,
        client: publicClient,
      })

      const available = await contract.read.isSubnameAvailable([subname])
      return available as boolean
    } catch (error) {
      console.error('Error checking subname availability:', error)
      return false
    }
  },

  // Get registration fee
  async getRegistrationFee(): Promise<string> {
    if (!CONTRACTS.SUBNAME_REGISTRAR) {
      return '0.001' // Default fee
    }

    try {
      const contract = getContract({
        address: CONTRACTS.SUBNAME_REGISTRAR as `0x${string}`,
        abi: SUBNAME_REGISTRAR_ABI,
        client: publicClient,
      })

      const fee = await contract.read.registrationFee()
      return formatEther(fee as bigint)
    } catch (error) {
      console.error('Error getting registration fee:', error)
      return '0.001'
    }
  },

  // Get user's subname
  async getUserSubname(address: string): Promise<string | null> {
    if (!CONTRACTS.SUBNAME_REGISTRAR) {
      return null
    }

    try {
      const contract = getContract({
        address: CONTRACTS.SUBNAME_REGISTRAR as `0x${string}`,
        abi: SUBNAME_REGISTRAR_ABI,
        client: publicClient,
      })

      const subname = await contract.read.getUserSubname([address as `0x${string}`])
      return subname as string || null
    } catch (error) {
      console.error('Error getting user subname:', error)
      return null
    }
  },

  // Format full ENS name
  formatFullName(subname: string): string {
    return `${subname}.${APP_CONFIG.DOMAIN}`
  },

  // Get ENS Limo URL
  getEnsLimoUrl(subname: string): string {
    return `https://${subname}.${APP_CONFIG.DOMAIN}.limo`
  },

  // Validate subname format
  validateSubname(subname: string): { valid: boolean; error?: string } {
    if (!subname) {
      return { valid: false, error: 'Subname is required' }
    }

    if (subname.length < 3) {
      return { valid: false, error: 'Subname must be at least 3 characters' }
    }

    if (subname.length > 32) {
      return { valid: false, error: 'Subname must be less than 32 characters' }
    }

    // Check for valid characters (alphanumeric and hyphens)
    const validPattern = /^[a-z0-9-]+$/
    if (!validPattern.test(subname)) {
      return { valid: false, error: 'Subname can only contain lowercase letters, numbers, and hyphens' }
    }

    // Cannot start or end with hyphen
    if (subname.startsWith('-') || subname.endsWith('-')) {
      return { valid: false, error: 'Subname cannot start or end with a hyphen' }
    }

    return { valid: true }
  },
}
