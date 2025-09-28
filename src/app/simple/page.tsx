'use client'

import Link from 'next/link'
import { Mail, MessageSquare, User, ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'

const features = [
  {
    icon: Mail,
    title: 'ENS Subnames',
    description: 'Claim your unique subname like username.mail.eth and own your Web3 identity',
  },
  {
    icon: MessageSquare,
    title: 'Secure Messaging',
    description: 'Send wallet-to-wallet messages with XMTP protocol - no phone numbers required',
  },
  {
    icon: User,
    title: 'Public Profile',
    description: 'Showcase your Web3 identity with customizable profiles on ENS Limo',
  },
]

const stats = [
  { label: 'Subnames Registered', value: '1,234+' },
  { label: 'Messages Sent', value: '50K+' },
  { label: 'Active Users', value: '890+' },
]

export default function SimplePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="px-4 py-20 sm:py-32">
        <div className="container mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <div className="flex items-center space-x-2 rounded-full bg-primary/10 px-4 py-2 text-sm text-primary">
              <Sparkles className="h-4 w-4" />
              <span>Web3 Gmail on Sepolia Testnet</span>
            </div>
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Own Your{' '}
            <span className="gradient-text">Web3 Identity</span>
            <br />
            Message Anyone
          </h1>

          <p className="mb-8 text-lg text-muted-foreground sm:text-xl lg:text-2xl">
            Claim your ENS subname, build your decentralized profile, and communicate 
            securely with wallet-to-wallet messaging powered by XMTP.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/register">
              <Button size="lg" className="group">
                Claim Your Subname
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="lg">
                Explore Dashboard
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-primary sm:text-4xl">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20">
        <div className="container mx-auto">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Everything You Need for{' '}
              <span className="gradient-text">Web3 Communication</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Built on Ethereum with cutting-edge protocols for the future of decentralized identity and messaging.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="h-full">
                  <CardHeader>
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                      <Icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 px-4 py-12">
        <div className="container mx-auto">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center space-x-2">
              <Mail className="h-5 w-5 text-primary" />
              <span className="font-semibold">ENS Subname Platform</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-foreground">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-foreground">
                Terms
              </Link>
              <Link href="/docs" className="hover:text-foreground">
                Docs
              </Link>
            </div>
          </div>
          
          <div className="mt-8 text-center text-sm text-muted-foreground">
            Built with ❤️ for the Web3 community. Powered by ENS, XMTP, and Ethereum.
          </div>
        </div>
      </footer>
    </div>
  )
}

