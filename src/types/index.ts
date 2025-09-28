export interface User {
  address: string
  ensName?: string
  subname?: string
  avatar?: string
  bio?: string
  socials?: {
    twitter?: string
    github?: string
    website?: string
  }
}

export interface Message {
  id: string
  content: string
  senderAddress: string
  recipientAddress: string
  timestamp: Date
  conversation: string
}

export interface Conversation {
  peerAddress: string
  peerEnsName?: string
  lastMessage?: Message
  lastMessageTime?: Date
  unreadCount: number
}

export interface SubnameRegistration {
  subname: string
  owner: string
  resolver: string
  registrationTime: Date
  expirationTime?: Date
}

export interface ENSProfile {
  name: string
  address: string
  avatar?: string
  description?: string
  email?: string
  url?: string
  twitter?: string
  github?: string
}

export interface XMTPClient {
  address: string
  conversations: unknown[]
  canMessage: (address: string) => Promise<boolean>
  sendMessage: (conversation: unknown, content: string) => Promise<unknown>
}

export interface XMTPMessage {
  sent: Date
  content: string
  senderAddress: string
}

export interface XMTPConversation {
  streamMessages: () => { on: (event: string, callback: (message: XMTPMessage) => void) => void }
  messages: () => Promise<XMTPMessage[]>
  send: (content: string) => Promise<XMTPMessage>
}

export interface ToastNotification {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  title: string
  message?: string
  duration?: number
}
