import React from 'react';
import Navbar from '../components/Navbar';
import MovieRow from '../components/MovieRow';
import { useStore } from '../lib/store';
import { Bookmark, Play, Trash2 } from 'lucide-react';
import { Navigate } from 'react-router-dom';

export default function Watchlist() {
  const { user } = useStore();

  if (!user) return <Navigate to="/" replace />;

  // Mock watchlist
  const watchlistMovies = [
    {
      id: '2',
      title: 'Demon Slayer',
      description: 'Anime action',
      thumbnail: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=2070&auto=format&fit=crop',
      videoUrl: '',
      type: 'anime',
      genre: ['Action'],
      year: 2022,
      rating: 9.1,
      country: 'Japan',
      language: 'Japanese',
      duration: '24 mins',
      createdAt: new Date(),
    }
  ];

  return (
    <div className="min-h-screen bg-luxury">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 md:px-12 pt-32">
        <header className="mb-12">
          <h1 className="text-4xl font-display font-black tracking-tight flex items-center gap-4">
            <Bookmark className="w-8 h-8 text-brand" />
            My Watchlist
          </h1>
          <p className="text-gray-400 mt-2">You have {watchlistMovies.length} titles saved for later.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {watchlistMovies.map(movie => (
            <div key={movie.id} className="glass p-4 rounded-2xl group relative overflow-hidden">
              <div className="aspect-video rounded-xl overflow-hidden mb-4">
                <img src={movie.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold">{movie.title}</h3>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="text-brand font-bold uppercase">{movie.type}</span>
                  <span>{movie.year}</span>
                  <span>{movie.duration}</span>
                </div>
              </div>
              
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-4">
                <button className="bg-brand w-12 h-12 rounded-full flex items-center justify-center active:scale-90 transition-all">
                  <Play className="w-6 h-6 fill-current" />
                </button>
                <button className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center hover:bg-red-500/20 hover:text-red-500 transition-all">
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {watchlistMovies.length === 0 && (
          <div className="py-32 text-center glass rounded-3xl">
            <div className="bg-white/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Bookmark className="w-10 h-10 text-gray-500" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Your watchlist is empty</h2>
            <p className="text-gray-400 mb-8 max-w-sm mx-auto">Start adding movies and series to your list to keep track of what you want to watch.</p>
            <button 
              onClick={() => window.location.href = '/'}
              className="bg-brand px-8 py-3 rounded-xl font-bold"
            >
              Browse Content
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
