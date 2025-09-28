'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
// import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { toast } from 'react-hot-toast'
import { 
  User, 
  ExternalLink, 
  Save, 
  Edit3,
  Twitter,
  Github,
  Globe,
  Mail,
  Copy,
  CheckCircle
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { ensUtils } from '@/lib/ens'
import { CONTRACTS } from '@/lib/web3'
// import { SUBNAME_REGISTRAR_ABI } from '@/lib/ens'
import { formatAddress, copyToClipboard } from '@/lib/utils'

interface ProfileData {
  subname: string | null
  avatar: string
  bio: string
  email: string
  website: string
  twitter: string
  github: string
}

export default function ProfilePage() {
  // const { address, isConnected } = useAccount()
  const address = '0x1234567890123456789012345678901234567890' // Mock address for now
  const isConnected = true // Mock connection status
  const [profile, setProfile] = useState<ProfileData>({
    subname: null,
    avatar: '',
    bio: '',
    email: '',
    website: '',
    twitter: '',
    github: '',
  })
  const [isEditing, setIsEditing] = useState(false)
  const [, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [copied, setCopied] = useState('')

  // const { writeContract, data: hash, isPending } = useWriteContract()
  // const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
  //   hash,
  // })
  // const writeContract = () => {} // Mock function
  const isPending = false
  const isConfirming = false
  const isSuccess = false

  // Load profile data
  useEffect(() => {
    const loadProfile = async () => {
      if (!address) {
        setLoading(false)
        return
      }

      try {
        // Get user's subname
        const subname = await ensUtils.getUserSubname(address)
        
        // TODO: Load profile data from ENS resolver
        // For now, using mock data
        setProfile({
          subname,
          avatar: '',
          bio: 'Web3 enthusiast and early adopter of decentralized technologies.',
          email: subname ? `${subname}@mail.eth` : '',
          website: '',
          twitter: '',
          github: '',
        })
      } catch (error) {
        console.error('Error loading profile:', error)
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [address])

  // Handle successful profile update
  useEffect(() => {
    if (isSuccess) {
      toast.success('Profile updated successfully!')
      setIsEditing(false)
      setSaving(false)
    }
  }, [isSuccess])

  const handleSaveProfile = async () => {
    if (!isConnected || !address || !profile.subname) {
      toast.error('Please connect your wallet and register a subname first')
      return
    }

    if (!CONTRACTS.SUBNAME_REGISTRAR) {
      toast.error('Subname registrar contract not configured')
      return
    }

    setSaving(true)

    try {
      // For demo purposes, we'll just update the bio
      // await writeContract({
      //   address: CONTRACTS.SUBNAME_REGISTRAR as `0x${string}`,
      //   abi: SUBNAME_REGISTRAR_ABI,
      //   functionName: 'updateProfile',
      //   args: ['description', profile.bio],
      // })
      console.log('Mock contract call:', profile)
    } catch (error: unknown) {
      console.error('Profile update error:', error)
      const errorMessage = error instanceof Error ? error.message : 'Failed to update profile'
      toast.error(errorMessage)
      setSaving(false)
    }
  }

  const handleCopy = async (text: string, type: string) => {
    try {
      await copyToClipboard(text)
      setCopied(type)
      toast.success(`${type} copied to clipboard`)
      setTimeout(() => setCopied(''), 2000)
    } catch {
      toast.error('Failed to copy')
    }
  }

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-md text-center">
          <Card>
            <CardHeader>
              <CardTitle>Connect Your Wallet</CardTitle>
              <CardDescription>
                Please connect your wallet to view and edit your profile
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Use the connect button in the navigation to get started.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-4xl"
      >
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              Your <span className="gradient-text">Web3 Profile</span>
            </h1>
            <p className="text-muted-foreground">
              Manage your decentralized identity and public information
            </p>
          </div>
          <Button
            onClick={() => setIsEditing(!isEditing)}
            variant={isEditing ? 'outline' : 'primary'}
          >
            <Edit3 className="mr-2 h-4 w-4" />
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <Card variant="glass">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-primary to-accent">
                  <User className="h-12 w-12 text-white" />
                </div>
                <CardTitle>
                  {profile.subname ? (
                    <div className="space-y-2">
                      <div className="text-xl">
                        {ensUtils.formatFullName(profile.subname)}
                      </div>
                      <div className="flex items-center justify-center space-x-2">
                        <code className="text-sm text-muted-foreground">
                          {formatAddress(address || '')}
                        </code>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCopy(address || '', 'Address')}
                          className="h-6 w-6 p-0"
                        >
                          {copied === 'Address' ? (
                            <CheckCircle className="h-3 w-3 text-green-500" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-muted-foreground">
                      No subname registered
                    </div>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {profile.subname && (
                  <a
                    href={ensUtils.getEnsLimoUrl(profile.subname)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 rounded-lg bg-primary/10 p-3 text-primary hover:bg-primary/20 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>View on ENS Limo</span>
                  </a>
                )}
                
                {/* Social Links */}
                <div className="space-y-2">
                  {profile.email && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{profile.email}</span>
                    </div>
                  )}
                  {profile.website && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <a href={profile.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        {profile.website}
                      </a>
                    </div>
                  )}
                  {profile.twitter && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Twitter className="h-4 w-4 text-muted-foreground" />
                      <a href={`https://twitter.com/${profile.twitter}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        @{profile.twitter}
                      </a>
                    </div>
                  )}
                  {profile.github && (
                    <div className="flex items-center space-x-2 text-sm">
                      <Github className="h-4 w-4 text-muted-foreground" />
                      <a href={`https://github.com/${profile.github}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        {profile.github}
                      </a>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Profile Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>
                  Update your public profile information stored on ENS
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Bio */}
                <div className="space-y-2">
                  <label htmlFor="bio" className="text-sm font-medium">
                    Bio
                  </label>
                  {isEditing ? (
                    <textarea
                      id="bio"
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[100px]"
                      placeholder="Tell the world about yourself..."
                      value={profile.bio}
                      onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {profile.bio || 'No bio set'}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  {isEditing ? (
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={profile.email}
                      onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {profile.email || 'No email set'}
                    </p>
                  )}
                </div>

                {/* Website */}
                <div className="space-y-2">
                  <label htmlFor="website" className="text-sm font-medium">
                    Website
                  </label>
                  {isEditing ? (
                    <Input
                      id="website"
                      type="url"
                      placeholder="https://yourwebsite.com"
                      value={profile.website}
                      onChange={(e) => setProfile(prev => ({ ...prev, website: e.target.value }))}
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {profile.website || 'No website set'}
                    </p>
                  )}
                </div>

                {/* Social Media */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="twitter" className="text-sm font-medium">
                      Twitter
                    </label>
                    {isEditing ? (
                      <Input
                        id="twitter"
                        placeholder="username"
                        value={profile.twitter}
                        onChange={(e) => setProfile(prev => ({ ...prev, twitter: e.target.value }))}
                      />
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        {profile.twitter ? `@${profile.twitter}` : 'No Twitter set'}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="github" className="text-sm font-medium">
                      GitHub
                    </label>
                    {isEditing ? (
                      <Input
                        id="github"
                        placeholder="username"
                        value={profile.github}
                        onChange={(e) => setProfile(prev => ({ ...prev, github: e.target.value }))}
                      />
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        {profile.github || 'No GitHub set'}
                      </p>
                    )}
                  </div>
                </div>

                {/* Save Button */}
                {isEditing && (
                  <div className="flex justify-end space-x-2">
                    <Button
                      variant="outline"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSaveProfile}
                      disabled={!profile.subname || saving || isPending || isConfirming}
                      loading={saving || isPending || isConfirming}
                    >
                      <Save className="mr-2 h-4 w-4" />
                      Save Changes
                    </Button>
                  </div>
                )}

                {/* No Subname Warning */}
                {!profile.subname && (
                  <div className="rounded-lg bg-yellow-500/10 border border-yellow-500/20 p-4">
                    <div className="flex items-center space-x-2">
                      <User className="h-5 w-5 text-yellow-500" />
                      <div>
                        <h3 className="font-medium text-yellow-500">No Subname Registered</h3>
                        <p className="text-sm text-muted-foreground">
                          Register an ENS subname to create your Web3 profile and enable all features.
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2"
                          onClick={() => window.location.href = '/register'}
                        >
                          Register Subname
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
