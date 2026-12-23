'use client';

import Link from 'next/link';
import WorldSelector, { World } from '../components/WorldSelector';

const WORLDS: World[] = [
  { id: 'fantasy', name: 'Fantasy', description: "A fantasy world where you can play as a tiny person in an interactive giantess story." },
  { id: 'modern', name: 'Modern World', description: "A modern world, resembling our own - where anything can happen in the real world." },
  { id: 'animals', name: 'Anthropomorphic animals', description: "A modern world inhabited by anthropomorphic animals in a realistic setting." },
];

export default function WorldsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="sticky top-0 glass backdrop-blur-md bg-white/70 border-b border-gray-200">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold gradient-text">GTSPlay</Link>
          <nav className="hidden md:flex gap-6">
            <a href="#explore" className="px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition">Explore worlds</a>
            <a href="/pricing" className="px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition">Pricing</a>
          </nav>
        </div>
      </header>

      {/* Worlds Hero */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
          Explore Worlds
        </h1>

        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Choose a world and start your interactive AI-powered adventure! 
          No login required - just start chatting instantly.
        </p>
      </section>

      {/* Worlds Grid */}
      <WorldSelector 
        worlds={WORLDS}
        onSelectWorld={(id) => window.location.href = `/world/${id}`}
      />

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Why GTSPlay?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-xl border border-gray-200">
              <h3 className="text-xl font-bold mb-3 gradient-text">🚀 Free AI Chat</h3>
              <p className="text-gray-600 dark:text-gray-400">Unlimited AI conversations powered by local models - no credits needed!</p>
            </div>

            <div className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-xl border border-gray-200">
              <h3 className="text-xl font-bold mb-3 gradient-text">🤖 Local AI</h3>
              <p className="text-gray-600 dark:text-gray-400">Powered by your local Ollama - completely private and offline.</p>
            </div>

            <div className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-xl border border-gray-200">
              <h3 className="text-xl font-bold mb-3 gradient-text">🎨 POV Images</h3>
              <p className="text-gray-600 dark:text-gray-400">Generate custom scenes from your point of view instantly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <Link href="/" className="text-3xl font-bold gradient-text">GTSPlay</Link>

            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <a href="/privacy" className="hover:text-gray-300 transition">Privacy</a>
              <a href="/terms" className="hover:text-gray-300 transition">Terms</a>
              <a href="/pricing" className="hover:text-gray-300 transition">Pricing</a>
              <a href="/contact" className="hover:text-gray-300 transition">Contact</a>
            </div>

            <div className="text-sm text-gray-400">
              GTSPlay · Local AI Powered by Ollama
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}