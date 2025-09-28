'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
// import { useAccount } from 'wagmi'
import Link from 'next/link'
import { 
  Mail, 
  MessageSquare, 
  User, 
  Settings, 
  ExternalLink, 
  Copy,
  CheckCircle,
  AlertCircle,
  Plus,
  Activity,
  Shield,
  Globe,
  Clock,
  Star,
  ArrowUpRight
} from 'lucide-react'
import { toast } from 'react-hot-toast'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ensUtils } from '@/lib/ens'
import { formatAddress, copyToClipboard } from '@/lib/utils'

interface DashboardStats {
  subname: string | null
  messagesCount: number
  conversationsCount: number
  profileComplete: boolean
  lastActivity: string
  networkStatus: 'connected' | 'disconnected'
  reputation: number
}

interface RecentActivity {
  id: string
  type: 'message' | 'subname' | 'profile'
  title: string
  description: string
  timestamp: string
  icon: React.ComponentType<any>
}

const recentActivities: RecentActivity[] = [
  {
    id: '1',
    type: 'message',
    title: 'New message from alice.eth',
    description: 'Hey! How are you doing?',
    timestamp: '2 minutes ago',
    icon: MessageSquare,
  },
  {
    id: '2',
    type: 'subname',
    title: 'Subname registered',
    description: 'Successfully claimed yourname.mail.eth',
    timestamp: '1 hour ago',
    icon: Mail,
  },
  {
    id: '3',
    type: 'profile',
    title: 'Profile updated',
    description: 'Added social links to your profile',
    timestamp: '3 hours ago',
    icon: User,
  },
]

export default function DashboardPage() {
  // const { address, isConnected } = useAccount()
  const address = '0x1234567890123456789012345678901234567890' // Mock address for now
  const isConnected = true // Mock connection status
  const [stats, setStats] = useState<DashboardStats>({
    subname: null,
    messagesCount: 0,
    conversationsCount: 0,
    profileComplete: false,
    lastActivity: 'Never',
    networkStatus: 'disconnected',
    reputation: 0,
  })
  const [, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  // Load user data
  useEffect(() => {
    const loadUserData = async () => {
      if (!address) {
        setLoading(false)
        return
      }

      try {
        // Get user's subname
        const subname = await ensUtils.getUserSubname(address)
        
        // TODO: Get XMTP stats (messages, conversations)
        // TODO: Check profile completeness
        
        setStats({
          subname,
          messagesCount: Math.floor(Math.random() * 50), // Mock data
          conversationsCount: Math.floor(Math.random() * 10), // Mock data
          profileComplete: !!subname,
          lastActivity: '2 minutes ago',
          networkStatus: 'connected',
          reputation: Math.floor(Math.random() * 100),
        })
      } catch {
        console.error('Error loading user data')
      } finally {
        setLoading(false)
      }
    }

    loadUserData()
  }, [address])

  const handleCopyAddress = async () => {
    if (!address) return
    
    try {
      await copyToClipboard(address)
      setCopied(true)
      toast.success('Address copied to clipboard')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Failed to copy address')
    }
  }

  const handleCopySubname = async () => {
    if (!stats.subname) return
    
    const fullName = ensUtils.formatFullName(stats.subname)
    try {
      await copyToClipboard(fullName)
      toast.success('Subname copied to clipboard')
    } catch {
      toast.error('Failed to copy subname')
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
                Please connect your wallet to access the dashboard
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
      >
        {/* Enhanced Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="mb-2 text-3xl font-bold">
                Welcome to your <span className="gradient-text">Dashboard</span>
              </h1>
              <p className="text-muted-foreground">
                Manage your Web3 identity and communications
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant={stats.networkStatus === 'connected' ? 'success' : 'destructive'}>
                <div className={`w-2 h-2 rounded-full mr-2 ${stats.networkStatus === 'connected' ? 'bg-green-500' : 'bg-red-500'}`} />
                {stats.networkStatus === 'connected' ? 'Connected' : 'Disconnected'}
              </Badge>
            </div>
          </div>
        </div>

        {/* Enhanced User Info Card */}
        <Card variant="glass" className="mb-8 hover-lift">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <span>Your Web3 Identity</span>
              </CardTitle>
              <div className="flex items-center space-x-2">
                <Badge variant="outline">
                  <Star className="h-3 w-3 mr-1" />
                  Reputation: {stats.reputation}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Wallet Address */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">
                  Wallet Address
                </label>
                <div className="flex items-center space-x-2">
                  <code className="flex-1 rounded bg-muted px-3 py-2 text-sm font-mono">
                    {formatAddress(address || '')}
                  </code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopyAddress}
                    className="h-8 w-8 p-0 hover:bg-accent/50"
                  >
                    {copied ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* ENS Subname */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">
                  ENS Subname
                </label>
                <div>
                  {stats.subname ? (
                    <div className="flex items-center space-x-2">
                      <code className="flex-1 rounded bg-muted px-3 py-2 text-sm font-mono">
                        {ensUtils.formatFullName(stats.subname)}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleCopySubname}
                        className="h-8 w-8 p-0 hover:bg-accent/50"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-muted-foreground">
                        No subname registered
                      </span>
                      <Link href="/register">
                        <Button size="sm" variant="outline" className="hover-lift">
                          <Plus className="mr-1 h-3 w-3" />
                          Register
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              </div>

              {/* Last Activity */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">
                  Last Activity
                </label>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{stats.lastActivity}</span>
                </div>
              </div>
            </div>

            {/* ENS Limo Link */}
            {stats.subname && (
              <div className="mt-6 pt-4 border-t border-border">
                <a
                  href={ensUtils.getEnsLimoUrl(stats.subname)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm text-primary hover:underline hover:no-underline transition-all duration-300"
                >
                  <Globe className="mr-2 h-4 w-4" />
                  View Public Profile on ENS Limo
                  <ExternalLink className="ml-1 h-3 w-3" />
                </a>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Enhanced Stats Grid */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="hover-lift">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Messages Sent
                  </CardTitle>
                  <MessageSquare className="h-4 w-4 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-1">{stats.messagesCount}</div>
                <div className="flex items-center text-sm text-green-500">
                  <ArrowUpRight className="h-3 w-3 mr-1" />
                  +12% this week
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="hover-lift">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Conversations
                  </CardTitle>
                  <Activity className="h-4 w-4 text-accent" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-accent mb-1">{stats.conversationsCount}</div>
                <div className="flex items-center text-sm text-green-500">
                  <ArrowUpRight className="h-3 w-3 mr-1" />
                  +3 this week
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="hover-lift">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Profile Status
                  </CardTitle>
                  <Shield className="h-4 w-4 text-green-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2 mb-2">
                  {stats.profileComplete ? (
                    <>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-lg font-semibold text-green-500">Complete</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-5 w-5 text-yellow-500" />
                      <span className="text-lg font-semibold text-yellow-500">Incomplete</span>
                    </>
                  )}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stats.profileComplete ? 'All set!' : 'Complete your profile'}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="hover-lift">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Network
                  </CardTitle>
                  <Globe className="h-4 w-4 text-blue-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-lg font-semibold mb-1">Sepolia</div>
                <div className="text-sm text-muted-foreground">Testnet</div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5 text-primary" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => {
                    const Icon = activity.icon
                    return (
                      <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                        className="flex items-start space-x-3 p-3 rounded-lg hover:bg-accent/50 transition-colors"
                      >
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Icon className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium">{activity.title}</div>
                          <div className="text-xs text-muted-foreground">{activity.description}</div>
                          <div className="text-xs text-muted-foreground mt-1">{activity.timestamp}</div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <div className="lg:col-span-2 grid gap-6 sm:grid-cols-2">
            {/* Communication */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Card variant="gradient" className="h-full hover-lift">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 rounded-lg bg-primary/20">
                      <MessageSquare className="h-5 w-5 text-primary" />
                    </div>
                    <span>Communication</span>
                  </CardTitle>
                  <CardDescription>
                    Start messaging and manage your conversations
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Link href="/inbox" className="block">
                    <Button className="w-full justify-start hover-lift" size="lg">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Go to Inbox
                    </Button>
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    Send secure, wallet-to-wallet messages using XMTP protocol
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Profile Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <Card variant="glass" className="h-full hover-lift">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 rounded-lg bg-accent/20">
                      <Settings className="h-5 w-5 text-accent" />
                    </div>
                    <span>Profile & Settings</span>
                  </CardTitle>
                  <CardDescription>
                    Customize your Web3 identity and preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Link href="/profile" className="block">
                    <Button variant="outline" className="w-full justify-start hover-lift" size="lg">
                      <User className="mr-2 h-4 w-4" />
                      Edit Profile
                    </Button>
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    Update your avatar, bio, and social links
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Registration CTA */}
        {!stats.subname && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8"
          >
            <Card variant="gradient" className="text-center">
              <CardHeader>
                <CardTitle className="flex items-center justify-center space-x-2">
                  <Mail className="h-6 w-6" />
                  <span>Complete Your Setup</span>
                </CardTitle>
                <CardDescription>
                  Register your ENS subname to unlock all features
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/register">
                  <Button size="lg" className="group">
                    Register Your Subname
                    <Plus className="ml-2 h-4 w-4 transition-transform group-hover:scale-110" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
