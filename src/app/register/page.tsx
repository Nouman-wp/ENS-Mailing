'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
// import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
// import { parseEther } from 'viem'
import { toast } from 'react-hot-toast'
import { CheckCircle, AlertCircle, Loader2, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { ensUtils } from '@/lib/ens'
import { CONTRACTS, APP_CONFIG } from '@/lib/web3'
// import { SUBNAME_REGISTRAR_ABI } from '@/lib/ens'

export default function RegisterPage() {
  // const { address, isConnected } = useAccount()
  const address = '0x1234567890123456789012345678901234567890' // Mock address for now
  const isConnected = true // Mock connection status
  const [subname, setSubname] = useState('')
  const [isChecking, setIsChecking] = useState(false)
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null)
  const [registrationFee, setRegistrationFee] = useState('0.001')
  const [validationError, setValidationError] = useState('')

  // const { writeContract, data: hash, isPending } = useWriteContract()
  // const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
  //   hash,
  // })
  // const writeContract = () => {} // Mock function
  const hash: string | undefined = undefined
  const isPending = false
  const isConfirming = false
  const isSuccess = false

  // Check subname availability
  const checkAvailability = async (name: string) => {
    if (!name) {
      setIsAvailable(null)
      return
    }

    const validation = ensUtils.validateSubname(name)
    if (!validation.valid) {
      setValidationError(validation.error || '')
      setIsAvailable(null)
      return
    }

    setValidationError('')
    setIsChecking(true)

    try {
      const available = await ensUtils.isSubnameAvailable(name)
      setIsAvailable(available)
    } catch (error) {
      console.error('Error checking availability:', error)
      setIsAvailable(null)
    } finally {
      setIsChecking(false)
    }
  }

  // Get registration fee
  useEffect(() => {
    const getFee = async () => {
      try {
        const fee = await ensUtils.getRegistrationFee()
        setRegistrationFee(fee)
      } catch (error) {
        console.error('Error getting registration fee:', error)
      }
    }
    getFee()
  }, [])

  // Debounced availability check
  useEffect(() => {
    const timer = setTimeout(() => {
      if (subname) {
        checkAvailability(subname.toLowerCase())
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [subname])

  const handleRegister = async () => {
    if (!isConnected || !address) {
      toast.error('Please connect your wallet first')
      return
    }

    if (!CONTRACTS.SUBNAME_REGISTRAR) {
      toast.error('Subname registrar contract not configured')
      return
    }

    if (!subname || !isAvailable) {
      toast.error('Please enter a valid and available subname')
      return
    }

    try {
      // await writeContract({
      //   address: CONTRACTS.SUBNAME_REGISTRAR as `0x${string}`,
      //   abi: SUBNAME_REGISTRAR_ABI,
      //   functionName: 'registerSubname',
      //   args: [subname.toLowerCase()],
      //   value: parseEther(registrationFee),
      // })
      console.log('Mock contract call:', { subname, registrationFee })
    } catch (error: unknown) {
      console.error('Registration error:', error)
      const errorMessage = error instanceof Error ? error.message : 'Registration failed'
      toast.error(errorMessage)
    }
  }

  // Handle successful registration
  useEffect(() => {
    if (isSuccess) {
      toast.success('Subname registered successfully!')
      // Reset form
      setSubname('')
      setIsAvailable(null)
    }
  }, [isSuccess])

  const getAvailabilityIcon = () => {
    if (isChecking) return <Loader2 className="h-4 w-4 animate-spin" />
    if (isAvailable === true) return <CheckCircle className="h-4 w-4 text-green-500" />
    if (isAvailable === false) return <AlertCircle className="h-4 w-4 text-red-500" />
    return null
  }

  const getAvailabilityText = () => {
    if (isChecking) return 'Checking availability...'
    if (isAvailable === true) return 'Available!'
    if (isAvailable === false) return 'Already taken'
    return ''
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-2xl"
      >
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-4xl font-bold">
            Claim Your <span className="gradient-text">ENS Subname</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Register your unique Web3 identity on the Sepolia testnet
          </p>
        </div>

        {/* Registration Form */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle>Register Subname</CardTitle>
            <CardDescription>
              Choose your subname to create your Web3 identity like username.{APP_CONFIG.DOMAIN}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Subname Input */}
            <div className="space-y-2">
              <label htmlFor="subname" className="text-sm font-medium">
                Choose your subname
              </label>
              <div className="relative">
                <Input
                  id="subname"
                  type="text"
                  placeholder="Enter subname"
                  value={subname}
                  onChange={(e) => setSubname(e.target.value)}
                  error={validationError}
                  className="pr-10"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  {getAvailabilityIcon()}
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {subname && `${subname.toLowerCase()}.${APP_CONFIG.DOMAIN}`}
                </span>
                <span className={`font-medium ${
                  isAvailable === true ? 'text-green-500' : 
                  isAvailable === false ? 'text-red-500' : 
                  'text-muted-foreground'
                }`}>
                  {getAvailabilityText()}
                </span>
              </div>
            </div>

            {/* Registration Fee */}
            <div className="rounded-lg bg-muted/50 p-4">
              <div className="flex items-center justify-between">
                <span className="font-medium">Registration Fee</span>
                <span className="text-lg font-bold">{registrationFee} ETH</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                One-time fee to register your subname on Sepolia testnet
              </p>
            </div>

            {/* Connect Wallet or Register Button */}
            {!isConnected ? (
              <div className="text-center">
                <p className="mb-4 text-sm text-muted-foreground">
                  Connect your wallet to register a subname
                </p>
                <Button disabled>Connect Wallet First</Button>
              </div>
            ) : (
              <Button
                onClick={handleRegister}
                disabled={!subname || !isAvailable || isPending || isConfirming}
                loading={isPending || isConfirming}
                className="w-full"
                size="lg"
              >
                {isPending ? 'Confirming Transaction...' :
                 isConfirming ? 'Waiting for Confirmation...' :
                 'Register Subname'}
              </Button>
            )}

            {/* Transaction Status */}
            {hash && (
              <div className="rounded-lg bg-primary/10 p-4">
                <div className="flex items-center space-x-2">
                  {isConfirming ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : isSuccess ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-yellow-500" />
                  )}
                  <span className="font-medium">
                    {isConfirming ? 'Transaction Pending' :
                     isSuccess ? 'Registration Successful!' :
                     'Transaction Submitted'}
                  </span>
                </div>
                <a
                  href={`https://sepolia.etherscan.io/tx/${hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center text-sm text-primary hover:underline"
                >
                  View on Etherscan
                  <ExternalLink className="ml-1 h-3 w-3" />
                </a>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Info Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">What you get</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Your unique Web3 identity</li>
                <li>• Wallet-to-wallet messaging</li>
                <li>• Public profile on ENS Limo</li>
                <li>• Decentralized ownership</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Next steps</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Set up your profile</li>
                <li>• Start messaging others</li>
                <li>• Share your .eth.limo link</li>
                <li>• Join the Web3 community</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  )
}
