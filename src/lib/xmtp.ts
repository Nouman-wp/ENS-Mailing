import { Client } from '@xmtp/xmtp-js'
import { Signer } from 'ethers'
import { APP_CONFIG } from './web3'
import type { Conversation, Message } from '@/types'

export class XMTPService {
  private client: Client | null = null
  private conversations: Map<string, any> = new Map()

  async initialize(signer: Signer): Promise<Client> {
    try {
      // Create XMTP client
      this.client = await Client.create(signer, {
        env: APP_CONFIG.XMTP_ENV as 'dev' | 'production' | 'local',
      })

      console.log('XMTP client initialized for address:', this.client.address)
      return this.client
    } catch (error) {
      console.error('Failed to initialize XMTP client:', error)
      throw error
    }
  }

  async getConversations(): Promise<Conversation[]> {
    if (!this.client) {
      throw new Error('XMTP client not initialized')
    }

    try {
      const conversations = await this.client.conversations.list()
      
      const conversationList: Conversation[] = await Promise.all(
        conversations.map(async (conv) => {
          const messages = await conv.messages()
          const lastMessage = messages[messages.length - 1]
          
          return {
            peerAddress: conv.peerAddress,
            peerEnsName: undefined, // TODO: Resolve ENS name
            lastMessage: lastMessage ? {
              id: `${conv.peerAddress}-${lastMessage.sent.getTime()}`,
              content: lastMessage.content,
              senderAddress: lastMessage.senderAddress,
              recipientAddress: conv.peerAddress,
              timestamp: lastMessage.sent,
              conversation: conv.peerAddress,
            } : undefined,
            lastMessageTime: lastMessage?.sent,
            unreadCount: 0, // TODO: Implement unread count
          }
        })
      )

      return conversationList.sort((a, b) => {
        const timeA = a.lastMessageTime?.getTime() || 0
        const timeB = b.lastMessageTime?.getTime() || 0
        return timeB - timeA
      })
    } catch (error) {
      console.error('Failed to get conversations:', error)
      return []
    }
  }

  async getOrCreateConversation(peerAddress: string): Promise<any> {
    if (!this.client) {
      throw new Error('XMTP client not initialized')
    }

    try {
      // Check if conversation already exists
      let conversation = this.conversations.get(peerAddress)
      
      if (!conversation) {
        // Create new conversation
        conversation = await this.client.conversations.newConversation(peerAddress)
        this.conversations.set(peerAddress, conversation)
      }

      return conversation
    } catch (error) {
      console.error('Failed to get or create conversation:', error)
      throw error
    }
  }

  async sendMessage(peerAddress: string, content: string): Promise<Message> {
    if (!this.client) {
      throw new Error('XMTP client not initialized')
    }

    try {
      const conversation = await this.getOrCreateConversation(peerAddress)
      const sentMessage = await conversation.send(content)

      return {
        id: `${peerAddress}-${sentMessage.sent.getTime()}`,
        content: sentMessage.content,
        senderAddress: sentMessage.senderAddress,
        recipientAddress: peerAddress,
        timestamp: sentMessage.sent,
        conversation: peerAddress,
      }
    } catch (error) {
      console.error('Failed to send message:', error)
      throw error
    }
  }

  async getMessages(peerAddress: string): Promise<Message[]> {
    if (!this.client) {
      throw new Error('XMTP client not initialized')
    }

    try {
      const conversation = await this.getOrCreateConversation(peerAddress)
      const messages = await conversation.messages()

      return messages.map((msg: any) => ({
        id: `${peerAddress}-${msg.sent.getTime()}`,
        content: msg.content,
        senderAddress: msg.senderAddress,
        recipientAddress: peerAddress,
        timestamp: msg.sent,
        conversation: peerAddress,
      }))
    } catch (error) {
      console.error('Failed to get messages:', error)
      return []
    }
  }

  async canMessage(peerAddress: string): Promise<boolean> {
    if (!this.client) {
      return false
    }

    try {
      return await this.client.canMessage(peerAddress)
    } catch (error) {
      console.error('Failed to check if can message:', error)
      return false
    }
  }

  streamMessages(peerAddress: string, callback: (message: Message) => void) {
    if (!this.client) {
      throw new Error('XMTP client not initialized')
    }

    this.getOrCreateConversation(peerAddress).then(async (conversation) => {
      const stream = await conversation.streamMessages()
      
      for await (const message of stream) {
        const formattedMessage: Message = {
          id: `${peerAddress}-${(message as any).sent.getTime()}`,
          content: (message as any).content,
          senderAddress: (message as any).senderAddress,
          recipientAddress: peerAddress,
          timestamp: (message as any).sent,
          conversation: peerAddress,
        }
        callback(formattedMessage)
      }
    }).catch((error) => {
      console.error('Failed to stream messages:', error)
    })
  }

  disconnect() {
    this.client = null
    this.conversations.clear()
  }

  get isConnected(): boolean {
    return this.client !== null
  }

  get address(): string | null {
    return this.client?.address || null
  }
}

// Singleton instance
export const xmtpService = new XMTPService()
