import Link from 'next/link'

export default function SimpleHome() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Simple Navigation */}
      <nav className="bg-slate-800 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">ENS Mail</h1>
          <div className="space-x-4">
            <Link href="/" className="text-blue-400 hover:text-blue-300">Home</Link>
            <Link href="/dashboard" className="text-gray-300 hover:text-white">Dashboard</Link>
            <Link href="/inbox" className="text-gray-300 hover:text-white">Inbox</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-20">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-6">
            Own Your <span className="text-blue-400">Web3 Identity</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Claim your ENS subname, build your decentralized profile, and communicate 
            securely with wallet-to-wallet messaging powered by XMTP.
          </p>
          <div className="space-x-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold">
              Get Started
            </button>
            <button className="border border-gray-600 text-gray-300 hover:bg-gray-800 px-8 py-3 rounded-lg text-lg">
              Learn More
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="bg-slate-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">ENS Subnames</h3>
            <p className="text-gray-300">Claim your unique subname like username.mail.eth</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Secure Messaging</h3>
            <p className="text-gray-300">Send wallet-to-wallet messages with XMTP protocol</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Public Profile</h3>
            <p className="text-gray-300">Showcase your Web3 identity with customizable profiles</p>
          </div>
        </div>
      </main>
    </div>
  )
}
