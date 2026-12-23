'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import WorldSelector, { World } from '../../components/WorldSelector';

const WORLDS: World[] = [
  { id: 'fantasy', name: 'Fantasy', description: "A fantasy world where you can play as a tiny person in an interactive giantess story." },
  { id: 'modern', name: 'Modern World', description: "A modern world, resembling our own - where anything can happen in the real world." },
  { id: 'animals', name: 'Anthropomorphic animals', description: "A modern world inhabited by anthropomorphic animals in a realistic setting." },
];

export default function WorldPage() {
  const params = useParams<{ world: string }>();
'use client';

import Link from 'next/link';
import WorldSelector, { World } from '../../components/WorldSelector';

const WORLDS: World[] = [
  { id: 'fantasy', name: 'Fantasy', description: "A fantasy world where you can play as a tiny person in an interactive giantess story." },
  { id: 'modern', name: 'Modern World', description: "A modern world, resembling our own - where anything can happen in the real world." },
  { id: 'animals', name: 'Anthropomorphic animals', description: "A modern world inhabited by anthropomorphic animals in a realistic setting." },
];

export default function WorldPage({ params }: { params: { world: string } }) {
  const [selectedStory, setSelectedStory] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Back Button */}
      <header className="sticky top-0 glass backdrop-blur-md bg-white/70 border-b border-gray-200">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/worlds" className="text-xl font-bold text-indigo-600 hover:text-indigo-800 transition">
            ← Worlds
          </Link>
          <h1 className="text-2xl font-bold gradient-text">{WORLDS.find(w => w.id === params.world)?.name || 'World'}</h1>
        </div>
      </header>

      {/* World Welcome */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Welcome to {WORLDS.find(w => w.id === params.world)?.name || 'this World'}!
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            {WORLDS.find(w => w.id === params.world)?.description}
          </p>

          {/* New Story Button */}
          <div className="flex gap-4 justify-center mb-12">
            <Link 
              href={`/stories/${params.world}`}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg hover:from-indigo-700 hover:to-purple-700 transition shadow-lg shadow-purple-500/25"
            >
              Start New Story
            </Link>
            <button className="px-8 py-4 rounded-xl bg-gray-100 dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-semibold text-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition">
              Browse Stories
            </button>
          </div>

          {/* World Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
            <div className="p-6 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold mb-2 text-gray-700 dark:text-gray-300">Guest Mode</h3>
              <p className="text-gray-600 dark:text-gray-400">Free AI chat - no login required!</p>
            </div>

            <div className="p-6 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold mb-2 text-gray-700 dark:text-gray-300">100% Local AI</h3>
              <p className="text-gray-600 dark:text-gray-400">Powered by your local Ollama</p>
            </div>

            <div className="p-6 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold mb-2 text-gray-700 dark:text-gray-300">Unlimited Chat</h3>
              <p className="text-gray-600 dark:text-gray-400">Free unlimited stories for guests</p>
            </div>
          </div>
        </div>
      </section>

      {/* World Selector */}
      <WorldSelector 
        worlds={WORLDS}
        activeWorld={params.world}
        onSelectWorld={(id) => window.location.href = `/world/${id}`}
      />
    </div>
  );
}