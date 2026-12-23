'use client';
export default function FantasyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="sticky top-0 glass backdrop-blur-md bg-white/70 border-b border-gray-200">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <a href="/worlds" className="text-xl font-bold text-indigo-600 hover:text-indigo-800 transition">← Worlds</a>
          <h1 className="text-2xl font-bold gradient-text">Fantasy World</h1>
        </div>
      </header>

      {/* Content */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-4xl font-bold mb-6">✨ Fantasy World ✨</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          A fantasy world where you can play as a tiny person in an interactive giantess story.
        </p>
        
        <a href="/stories" className="inline-block mt-6 px-8 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition">
          Start New Story
        </a>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
          <div className="p-6 rounded-xl bg-white/50 border">Magic & Mysticism</div>
          <div className="p-6 rounded-xl bg-white/50 border">Heroic Adventures</div>
          <div className="p-6 rounded-xl bg-white/50 border">Fantasy Settings</div>
        </div>
      </section>
    </div>
  );
}