'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Mail, MessageSquare, User, ArrowRight, Sparkles, Shield, Zap, Globe, Lock, Users, TrendingUp, Star, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'

const features = [
  {
    icon: Mail,
    title: 'ENS Subnames',
    description: 'Claim your unique subname like username.mail.eth and own your Web3 identity',
    gradient: 'from-blue-500 to-cyan-500',
    benefits: ['Decentralized ownership', 'No renewal fees', 'Full control'],
  },
  {
    icon: MessageSquare,
    title: 'Secure Messaging',
    description: 'Send wallet-to-wallet messages with XMTP protocol - no phone numbers required',
    gradient: 'from-purple-500 to-pink-500',
    benefits: ['End-to-end encryption', 'No central servers', 'Cross-platform'],
  },
  {
    icon: User,
    title: 'Public Profile',
    description: 'Showcase your Web3 identity with customizable profiles on ENS Limo',
    gradient: 'from-green-500 to-emerald-500',
    benefits: ['Customizable profiles', 'Social links', 'Professional presence'],
  },
]

const stats = [
  { label: 'Subnames Registered', value: '1,234+', icon: Globe },
  { label: 'Messages Sent', value: '50K+', icon: MessageSquare },
  { label: 'Active Users', value: '890+', icon: Users },
  { label: 'Success Rate', value: '99.9%', icon: TrendingUp },
]

const testimonials = [
  {
    name: 'Alex Chen',
    role: 'Web3 Developer',
    content: 'Finally, a messaging platform that respects privacy. The ENS integration is seamless!',
    avatar: 'AC',
  },
  {
    name: 'Sarah Johnson',
    role: 'DeFi Enthusiast',
    content: 'Love how easy it is to claim my subname and start messaging. The UI is beautiful!',
    avatar: 'SJ',
  },
  {
    name: 'Mike Rodriguez',
    role: 'Crypto Investor',
    content: 'This is the future of communication. No more giving out personal information.',
    avatar: 'MR',
  },
]

const benefits = [
  { icon: Lock, title: 'Privacy First', description: 'Your data stays yours' },
  { icon: Shield, title: 'Secure', description: 'End-to-end encryption' },
  { icon: Globe, title: 'Decentralized', description: 'No single point of failure' },
  { icon: Users, title: 'Community', description: 'Join the Web3 revolution' },
]

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-900 text-white overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,rgba(236,72,153,0.1),transparent_50%)]" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-40 right-20 w-32 h-32 bg-accent/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{ 
            y: [0, -15, 0],
            x: [0, 10, 0]
          }}
          transition={{ 
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-40 left-1/4 w-16 h-16 bg-purple-500/10 rounded-full blur-lg"
        />
      </div>

      {/* Hero Section */}
      <section className="relative px-4 py-20 sm:py-32">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-5xl"
          >
            <div className="mb-8 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-center space-x-2 rounded-full bg-blue-600/10 backdrop-blur-sm border border-blue-600/20 px-6 py-3 text-sm text-blue-400 hover:bg-blue-600/20 transition-all duration-300"
              >
                <Sparkles className="h-4 w-4 animate-pulse" />
                <span className="font-medium">Web3 Gmail on Sepolia Testnet</span>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              </motion.div>
            </div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl"
            >
              Own Your{' '}
              <span className="gradient-text text-shadow-lg">Web3 Identity</span>
              <br />
              <span className="text-white">Message Anyone</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-8 text-lg text-gray-300 sm:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed"
            >
              Claim your ENS subname, build your decentralized profile, and communicate 
              securely with wallet-to-wallet messaging powered by XMTP.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row mb-12"
            >
              <Link href="/register">
                <Button size="lg" className="group bg-blue-600 hover:bg-blue-700 text-white hover-lift">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Claim Your Subname
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" size="lg" className="border-gray-600 text-gray-300 hover:bg-gray-800 hover-lift">
                  <User className="mr-2 h-5 w-5" />
                  Explore Dashboard
                </Button>
              </Link>
            </motion.div>

            {/* Enhanced Stats */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 gap-6 sm:grid-cols-4 max-w-4xl mx-auto"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                    className="text-center p-4 rounded-xl bg-background/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 hover-lift"
                  >
                    <div className="flex items-center justify-center mb-2">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-primary sm:text-3xl mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative px-4 py-20">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Everything You Need for{' '}
              <span className="gradient-text">Web3 Communication</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Built on Ethereum with cutting-edge protocols for the future of decentralized identity and messaging.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card variant="glass" className="h-full hover-lift group">
                    <CardHeader>
                      <div className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-r ${feature.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                      <CardDescription className="text-base leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {feature.benefits.map((benefit, benefitIndex) => (
                          <div key={benefitIndex} className="flex items-center space-x-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                            <span className="text-muted-foreground">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative px-4 py-20 bg-muted/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Why Choose <span className="gradient-text">ENS Mail</span>?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Experience the next generation of decentralized communication
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-6 rounded-xl bg-background/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 hover-lift"
                >
                  <div className="flex items-center justify-center mb-4">
                    <div className="p-3 rounded-xl bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative px-4 py-20">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
              What Our <span className="gradient-text">Users Say</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Join thousands of users who have already embraced the future of communication
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card variant="glass" className="h-full hover-lift">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold text-sm">
                        {testimonial.avatar}
                      </div>
                      <div className="ml-3">
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground italic">&ldquo;{testimonial.content}&rdquo;</p>
                    <div className="flex mt-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-4 py-20">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mx-auto max-w-4xl text-center"
          >
            <Card variant="gradient" className="p-8 sm:p-12 relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />
              
              <div className="relative z-10">
                <div className="mb-6 flex justify-center">
                  <motion.div 
                    className="flex items-center space-x-4"
                    animate={{ 
                      scale: [1, 1.05, 1],
                      rotate: [0, 5, 0]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <div className="p-3 rounded-xl bg-primary/20">
                      <Shield className="h-8 w-8 text-primary" />
                    </div>
                    <div className="p-3 rounded-xl bg-accent/20">
                      <Zap className="h-8 w-8 text-accent" />
                    </div>
                    <div className="p-3 rounded-xl bg-green-500/20">
                      <Mail className="h-8 w-8 text-green-500" />
                    </div>
                  </motion.div>
                </div>
                
                <h2 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
                  Ready to Join the <span className="gradient-text">Future</span>?
                </h2>
                
                <p className="mb-8 text-lg text-muted-foreground max-w-2xl mx-auto">
                  Get started with your Web3 identity today. Claim your subname, 
                  connect with others, and experience the next generation of digital communication.
                </p>
                
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Link href="/register">
                    <Button size="lg" className="group btn-glow-primary hover-lift">
                      <Sparkles className="mr-2 h-5 w-5" />
                      Get Started Now
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                  <Link href="/inbox">
                    <Button variant="outline" size="lg" className="hover-lift">
                      <MessageSquare className="mr-2 h-5 w-5" />
                      Try Messaging
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="relative border-t border-border/40 px-4 py-16 bg-muted/20">
        <div className="container mx-auto">
          <div className="grid gap-8 md:grid-cols-4">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Mail className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold gradient-text">ENS Mail</span>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs">
                The future of decentralized communication. Own your identity, control your data.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                  <Globe className="h-4 w-4 text-primary" />
                </div>
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                  <MessageSquare className="h-4 w-4 text-primary" />
                </div>
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                  <Users className="h-4 w-4 text-primary" />
                </div>
              </div>
            </div>

            {/* Product */}
            <div className="space-y-4">
              <h3 className="font-semibold">Product</h3>
              <div className="space-y-2 text-sm">
                <Link href="/register" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Register Subname
                </Link>
                <Link href="/dashboard" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Dashboard
                </Link>
                <Link href="/inbox" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Messaging
                </Link>
                <Link href="/profile" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Profile
                </Link>
              </div>
            </div>

            {/* Resources */}
            <div className="space-y-4">
              <h3 className="font-semibold">Resources</h3>
              <div className="space-y-2 text-sm">
                <Link href="/docs" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Documentation
                </Link>
                <Link href="/guide" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Getting Started
                </Link>
                <Link href="/faq" className="block text-muted-foreground hover:text-foreground transition-colors">
                  FAQ
                </Link>
                <Link href="/support" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Support
                </Link>
              </div>
            </div>

            {/* Legal */}
            <div className="space-y-4">
              <h3 className="font-semibold">Legal</h3>
              <div className="space-y-2 text-sm">
                <Link href="/privacy" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
                <Link href="/cookies" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Cookie Policy
                </Link>
                <Link href="/security" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Security
                </Link>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-border/40">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="text-sm text-muted-foreground">
                Built with ❤️ for the Web3 community. Powered by ENS, XMTP, and Ethereum.
              </div>
              <div className="text-sm text-muted-foreground">
                © 2024 ENS Mail. All rights reserved.
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
