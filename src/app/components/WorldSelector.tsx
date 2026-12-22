'use client';

import React from 'react';

export interface World {
  id: string;
  name: string;
  description: string;
}

interface WorldSelectorProps {
  worlds: World[];
  onSelectWorld: (worldId: string) => void;
  activeWorld?: string;
}

export default function WorldSelector({ worlds, onSelectWorld, activeWorld }: WorldSelectorProps) {
  return (
    <section className="container mx-auto px-4 py-20">
      <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Explore worlds</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {worlds.map((world) => (
          <WorldCard 
            key={world.id} 
            world={world} 
            isActive={activeWorld === world.id}
            onClick={() => onSelectWorld(world.id)}
          />
        ))}
      </div>
    </section>
  );
}

interface WorldCardProps {
  world: World;
  isActive: boolean;
  onClick: () => void;
}

function WorldCard({ world, isActive, onClick }: WorldCardProps) {
  const getGradient = (id: string) => {
    switch(id) {
      case 'fantasy': return 'from-indigo-500 via-purple-500 to-pink-500';
      case 'modern': return 'from-emerald-500 via-teal-500 to-cyan-500';
      case 'animals': return 'from-orange-500 via-yellow-500 to-amber-500';
      default: return 'from-gray-500 via-gray-600 to-gray-700';
    }
  };

  return (
    <div 
      onClick={onClick}
      className={`relative rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl bg-gradient-to-br ${getGradient(world.id)} min-h-[300px] flex flex-col justify-between p-6`}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      <div className="relative z-10">
        <span className={`text-7xl font-bold text-white/20 absolute top-4 right-4 select-none`}>
          {world.id === 'fantasy' ? '01' : world.id === 'modern' ? '02' : '03'}
        </span>
        <h3 className="text-2xl font-bold text-white mb-2">
          {world.name}
        </h3>
        <p className="text-white/80 text-sm max-w-md">{world.description}</p>
      </div>

      <div className="relative z-10 mt-auto">
        {isActive ? (
          <span className="px-4 py-2 rounded-lg bg-white/20 backdrop-blur text-white font-semibold text-sm">
            Active World
          </span>
        ) : (
          <span className="px-4 py-2 rounded-lg bg-white/20 backdrop-blur text-white font-semibold text-sm hover:bg-white/30 transition">
            Enter world
          </span>
        )}
      </div>
    </div>
  );
}