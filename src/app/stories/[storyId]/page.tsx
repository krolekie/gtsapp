'use client';

// Dynamic import AI chat component
const MessageInput = dynamic(() => import('../components/Messages/Input'), { ssr: false });

// Dynamic import AI chat component
const MessageInput = dynamic(() => import('../components/Messages/Input'), { ssr: false });

import dynamic from 'next/dynamic';

import { useState } from 'react';
'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamic import AI chat component
const MessageInput = dynamic(() => import('../components/Messages/Input'), { ssr: false });

export default function StoryPage({ params }: { params: { storyId: string } }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Welcome to GTSPlay! Choose a world and start your adventure. Type anything - I'll respond as the giantess AI!",
    },
  ]);
  const [inputText, setInputText] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = { role: 'user', content: inputText };
    setMessages((prev) => [...prev, userMessage]);
    setInputText('');

    // Call AI API
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMessage.content }),
      });
      const data = await response.json();
      
      if (data.success) {
        setMessages((prev) => [...prev, { role: 'assistant', content: data.message }]);
      }
    } catch (error) {
      console.error('AI message error:', error);
      setMessages((prev) => [...prev, { 
        role: 'assistant', 
        content: "Sorry, AI is offline right now. Try refreshing the page or check your Ollama connection." 
      }]);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="sticky top-0 glass backdrop-blur-md bg-white/70 border-b border-gray-200">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold gradient-text">Your Story</h1>
          <button className="px-4 py-2 rounded-lg bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition">
            Back to Worlds
          </button>
        </div>
      </header>

      {/* Messages Container */}
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <div 
              key={index}
              className={`p-4 rounded-xl ${msg.role === 'user' ? 'bg-indigo-100 ml-8' : 'bg-white mr-8 shadow-sm'}`}
            >
              <div className="flex items-start space-x-3">
                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                    U
                  </div>
                )}
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-sm font-bold">
                    AI
                  </div>
                )}
                <div className="flex-1">
                  <p className={`${msg.role === 'user' ? 'text-indigo-900' : 'text-gray-800 dark:text-gray-200'}`}>
                    {msg.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <form onSubmit={handleSubmit} className="mt-6 flex gap-4">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type your message here..."
            className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button 
            type="submit"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-700 hover:to-purple-700 transition shadow-lg"
          >
            Send
          </button>
        </form>
      </main>
    </div>
  );
}