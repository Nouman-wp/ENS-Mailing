'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
// import { useAccount } from 'wagmi'
import { toast } from 'react-hot-toast'
import { 
  MessageSquare, 
  Send, 
  Plus, 
  Menu,
  X,
  User,
  Loader2,
  AlertCircle,
  Search,
  MoreVertical,
  Phone,
  Video,
  Smile,
  Paperclip,
  Clock,
  Check,
  CheckCheck
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { formatAddress, formatTime, isValidEthereumAddress } from '@/lib/utils'
import type { Conversation, Message } from '@/types'

// Dynamic import for XMTP to avoid SSR issues
let xmtpService: any = null
let ethers: any = null

const loadXMTP = async () => {
  if (typeof window !== 'undefined' && !xmtpService) {
    const [xmtpModule, ethersModule] = await Promise.all([
      import('@/lib/xmtp'),
      import('ethers')
    ])
    xmtpService = xmtpModule.xmtpService
    ethers = ethersModule
  }
}

export default function InboxPage() {
  // const { address, isConnected } = useAccount()
  const address = '0x1234567890123456789012345678901234567890' // Mock address for now
  const isConnected = true // Mock connection status
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [newConversationAddress, setNewConversationAddress] = useState('')
  const [showNewConversation, setShowNewConversation] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [xmtpInitialized, setXmtpInitialized] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Initialize XMTP
  useEffect(() => {
    const initXMTP = async () => {
      if (!isConnected || !address || typeof window === 'undefined') {
        setLoading(false)
        return
      }

      try {
        // Load XMTP dynamically
        await loadXMTP()
        
        if (!xmtpService || !ethers) {
          throw new Error('Failed to load XMTP modules')
        }

        // Get signer from window.ethereum
        if (window.ethereum) {
          const provider = new ethers.BrowserProvider(window.ethereum)
          const signer = await provider.getSigner()
          
          await xmtpService.initialize(signer)
          setXmtpInitialized(true)
          
          // Load conversations
          const convs = await xmtpService.getConversations()
          setConversations(convs)
        }
      } catch (error) {
        console.error('Failed to initialize XMTP:', error)
        toast.error('Failed to initialize messaging. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    // Only run on client side
    if (typeof window !== 'undefined') {
      initXMTP()
    } else {
      setLoading(false)
    }
  }, [isConnected, address])

  // Load messages for selected conversation
  useEffect(() => {
    const loadMessages = async () => {
      if (!selectedConversation || !xmtpInitialized) return

      try {
        const msgs = await xmtpService.getMessages(selectedConversation)
        setMessages(msgs)
      } catch (error) {
        console.error('Failed to load messages:', error)
        toast.error('Failed to load messages')
      }
    }

    loadMessages()
  }, [selectedConversation, xmtpInitialized])

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation || sending) return

    setSending(true)
    try {
      const message = await xmtpService.sendMessage(selectedConversation, newMessage.trim())
      setMessages(prev => [...prev, message])
      setNewMessage('')
      
      // Update conversation list
      const updatedConversations = await xmtpService.getConversations()
      setConversations(updatedConversations)
    } catch (error) {
      console.error('Failed to send message:', error)
      toast.error('Failed to send message')
    } finally {
      setSending(false)
    }
  }

  const handleStartNewConversation = async () => {
    if (!newConversationAddress.trim()) return

    const address = newConversationAddress.trim()
    if (!isValidEthereumAddress(address)) {
      toast.error('Please enter a valid Ethereum address')
      return
    }

    try {
      // Check if user can receive messages
      const canMessage = await xmtpService.canMessage(address)
      if (!canMessage) {
        toast.error('This address cannot receive XMTP messages')
        return
      }

      // Select this conversation
      setSelectedConversation(address)
      setShowNewConversation(false)
      setNewConversationAddress('')
      setShowMobileMenu(false)

      // Add to conversations if not already there
      const existingConv = conversations.find(c => c.peerAddress === address)
      if (!existingConv) {
        const newConv: Conversation = {
          peerAddress: address,
          unreadCount: 0,
        }
        setConversations(prev => [newConv, ...prev])
      }

      toast.success('Conversation started!')
    } catch (error) {
      console.error('Failed to start conversation:', error)
      toast.error('Failed to start conversation')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      action()
    }
  }

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-md text-center">
          <Card>
            <CardHeader>
              <CardTitle>Connect Your Wallet</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Please connect your wallet to access your inbox
              </p>
              <AlertCircle className="mx-auto h-12 w-12 text-muted-foreground" />
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="mt-2 text-sm text-muted-foreground">Initializing XMTP...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="sm"
        className="fixed top-20 left-4 z-50 md:hidden"
        onClick={() => setShowMobileMenu(!showMobileMenu)}
      >
        {showMobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </Button>

      {/* Enhanced Conversations Sidebar */}
      <div className={`
        ${showMobileMenu ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 fixed md:relative z-40 w-80 bg-background/95 backdrop-blur border-r border-border
        transition-transform duration-300 ease-in-out h-full
      `}>
        <div className="flex h-full flex-col">
          {/* Enhanced Header */}
          <div className="border-b border-border p-4 bg-background/50">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Conversations</h2>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 hover:bg-accent/50"
                >
                  <Search className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowNewConversation(true)}
                  className="h-8 w-8 p-0 hover:bg-accent/50"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {/* Search bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                className="pl-10 pr-4 py-2 text-sm"
              />
            </div>
          </div>

          {/* New Conversation Modal */}
          <AnimatePresence>
            {showNewConversation && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="border-b border-border p-4"
              >
                <div className="space-y-3">
                  <h3 className="font-medium">Start New Conversation</h3>
                  <Input
                    placeholder="Enter Ethereum address"
                    value={newConversationAddress}
                    onChange={(e) => setNewConversationAddress(e.target.value)}
                    onKeyPress={(e) => handleKeyPress(e, handleStartNewConversation)}
                  />
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      onClick={handleStartNewConversation}
                      disabled={!newConversationAddress.trim()}
                    >
                      Start
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowNewConversation(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Enhanced Conversations List */}
          <div className="flex-1 overflow-y-auto">
            {conversations.length === 0 ? (
              <div className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
                  <MessageSquare className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-medium mb-2">No conversations yet</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Start a new conversation to begin messaging
                </p>
                <Button
                  onClick={() => setShowNewConversation(true)}
                  size="sm"
                  className="hover-lift"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Start Conversation
                </Button>
              </div>
            ) : (
              <div className="space-y-1 p-2">
                {conversations.map((conversation, index) => (
                  <motion.button
                    key={conversation.peerAddress}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className={`
                      w-full rounded-xl p-3 text-left transition-all duration-200 hover-lift
                      ${selectedConversation === conversation.peerAddress
                        ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                        : 'hover:bg-accent/50'
                      }
                    `}
                    onClick={() => {
                      setSelectedConversation(conversation.peerAddress)
                      setShowMobileMenu(false)
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      {/* Enhanced Avatar */}
                      <div className="relative flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                          <User className="h-6 w-6 text-white" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-background"></div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <div className="font-medium truncate">
                            {conversation.peerEnsName || formatAddress(conversation.peerAddress)}
                          </div>
                          {conversation.lastMessageTime && (
                            <div className="text-xs opacity-70 flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              {formatTime(conversation.lastMessageTime)}
                            </div>
                          )}
                        </div>
                        
                        {conversation.lastMessage && (
                          <div className="truncate text-sm opacity-70 mb-1">
                            {conversation.lastMessage.content}
                          </div>
                        )}
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <span className="text-xs opacity-70">Online</span>
                          </div>
                          {conversation.unreadCount > 0 && (
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground font-semibold">
                              {conversation.unreadCount}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <>
            {/* Enhanced Chat Header */}
            <div className="border-b border-border p-4 bg-background/95 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                      <User className="h-6 w-6 text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-background"></div>
                  </div>
                  <div>
                    <div className="font-semibold text-lg">
                      {formatAddress(selectedConversation)}
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span>Online</span>
                      <span>•</span>
                      <span>{selectedConversation}</span>
                    </div>
                  </div>
                </div>
                
                {/* Chat actions */}
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 hover:bg-accent/50"
                  >
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 hover:bg-accent/50"
                  >
                    <Video className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 hover:bg-accent/50"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Enhanced Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-background to-muted/20">
              <AnimatePresence>
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className={`flex ${
                      message.senderAddress === address ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div className={`flex items-end space-x-2 max-w-xs lg:max-w-md ${
                      message.senderAddress === address ? 'flex-row-reverse space-x-reverse' : ''
                    }`}>
                      {/* Avatar for received messages */}
                      {message.senderAddress !== address && (
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                            <User className="h-4 w-4 text-white" />
                          </div>
                        </div>
                      )}
                      
                      {/* Message bubble */}
                      <div className="flex flex-col">
                        <div
                          className={`px-4 py-3 rounded-2xl shadow-sm ${
                            message.senderAddress === address
                              ? 'bg-primary text-primary-foreground rounded-br-md'
                              : 'bg-background border border-border rounded-bl-md'
                          }`}
                        >
                          <div className="text-sm leading-relaxed">{message.content}</div>
                        </div>
                        
                        {/* Message metadata */}
                        <div className={`flex items-center space-x-1 mt-1 ${
                          message.senderAddress === address ? 'justify-end' : 'justify-start'
                        }`}>
                          <div className="text-xs text-muted-foreground">
                            {formatTime(message.timestamp)}
                          </div>
                          {message.senderAddress === address && (
                            <div className="flex items-center space-x-1">
                              <Check className="h-3 w-3 text-muted-foreground" />
                              <CheckCheck className="h-3 w-3 text-primary" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Enhanced Message Input */}
            <div className="border-t border-border bg-background/95 backdrop-blur-sm p-4">
              <div className="flex items-end space-x-3">
                {/* Attachment and emoji buttons */}
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 hover:bg-accent/50"
                  >
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 hover:bg-accent/50"
                  >
                    <Smile className="h-4 w-4" />
                  </Button>
                </div>
                
                {/* Message input */}
                <div className="flex-1 relative">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => handleKeyPress(e, handleSendMessage)}
                    className="pr-12 py-3 rounded-2xl border-border focus:border-primary transition-colors"
                  />
                  {sending && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                    </div>
                  )}
                </div>
                
                {/* Send button */}
                <Button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim() || sending}
                  className="h-10 w-10 p-0 rounded-full btn-glow-primary"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              
              {/* Typing indicator or status */}
              {sending && (
                <div className="mt-2 text-xs text-muted-foreground flex items-center">
                  <Loader2 className="h-3 w-3 animate-spin mr-1" />
                  Sending message...
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-medium">Select a conversation</h3>
              <p className="text-sm text-muted-foreground">
                Choose a conversation from the sidebar to start messaging
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Overlay */}
      {showMobileMenu && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setShowMobileMenu(false)}
        />
      )}
    </div>
  )
}
