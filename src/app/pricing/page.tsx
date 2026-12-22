import Link from 'next/link';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-20">
      {/* Header */}
      <header className="sticky top-0 glass backdrop-blur-md bg-white/70 border-b border-gray-200">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold gradient-text">GTSPlay</Link>
          <nav className="hidden md:flex gap-6">
            <a href="/worlds" className="px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition">Worlds</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">Pricing</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12">
          Guest Mode is 100% FREE - no signup, no payments! Just chat.
        </p>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {/* Guest Plan */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border-2 border-purple-500">
            <h3 className="text-3xl font-bold text-center mb-4 gradient-text">Guest Mode</h3>
            <div className="flex items-baseline justify-center mb-2">
              <span className="text-6xl font-bold text-green-600">$FREE</span>
            </div>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-6">Unlimited chatting - forever!</p>

            <ul className="space-y-3 mb-8 text-left">
              <li className="flex items-center gap-2 text-sm">✓ Unlimited AI messages</li>
              <li className="flex items-center gap-2 text-sm">✓ Free image generation</li>
              <li className="flex items-center gap-2 text-sm">✓ All worlds accessible</li>
              <li className="flex items-center gap-2 text-sm">✓ No signup needed</li>
            </ul>

            <Link href="/worlds" className="block w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg text-center hover:from-indigo-700 hover:to-purple-700 transition shadow-lg">
              Start Free Now!
            </Link>

            <div className="mt-6 p-4 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-center">
              <p className="text-sm text-gray-700 dark:text-gray-300">💎 100% Free Forever!</p>
            </div>
          </div>

          {/* Local Ollama */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200">
            <h3 className="text-3xl font-bold text-center mb-4 gradient-text">Local Ollama</h3>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-6">Run AI locally with your own hardware!</p>

            <ul className="space-y-3 mb-8 text-left">
              <li className="flex items-center gap-2 text-sm">✓ Complete privacy</li>
              <li className="flex items-center gap-2 text-sm">✓ No internet needed</li>
              <li className="flex items-center gap-2 text-sm">✓ Free with your hardware</li>
              <li className="flex items-center gap-2 text-sm">✓ Support local AI development</li>
            </ul>

            <div className="p-4 rounded-xl bg-green-100 dark:bg-green-900/30 text-center">
              <p className="text-sm text-gray-700 dark:text-gray-300">⚙️ Requires local Ollama installation</p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 gradient-text">FAQ</h2>
          
          <div className="space-y-4">
            <div className="bg-white/50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200">
              <h3 className="text-lg font-bold mb-2">Q: Do I need to sign up?</h3>
              <p className="text-gray-600 dark:text-gray-400">No! Just start chatting - no signup needed.</p>
            </div>

            <div className="bg-white/50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200">
              <h3 className="text-lg font-bold mb-2">Q: How do I get free credits?</h3>
              <p className="text-gray-600 dark:text-gray-400">You're unlimited! Guest mode is 100% free forever.</p>
            </div>

            <div className="bg-white/50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200">
              <h3 className="text-lg font-bold mb-2">Q: Can I use my own AI models?</h3>
              <p className="text-gray-600 dark:text-gray-400">Yes! Connect your local Ollama for free private AI!</p>
            </div>
          </div>
        </section>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">GTSPlay · Guest Mode Free Forever · Powered by Local Ollama</p>
        </div>
      </footer>
    </div>
  );
}