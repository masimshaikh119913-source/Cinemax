import React, { useState } from 'react';
import { Search as SearchIcon, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Movie } from '../types';
import { MovieCard } from '../components/MovieRow';
import Navbar from '../components/Navbar';

export default function Search() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  // Mock search results
  const results: Movie[] = query ? [
    {
      id: '1',
      title: 'Extraction II',
      description: 'Action packed sequel',
      thumbnail: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop',
      videoUrl: '',
      type: 'movie',
      genre: ['Action'],
      year: 2023,
      rating: 8.5,
      country: 'USA',
      language: 'English',
      duration: '2h 3m',
      createdAt: new Date(),
    }
  ] : [];

  return (
    <div className="min-h-screen bg-luxury">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 md:px-12 pt-32">
        <div className="flex items-center gap-4 mb-12">
          <button 
            onClick={() => navigate(-1)}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-full transition-all"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1 glass flex items-center px-6 py-4 rounded-2xl ring-2 ring-brand/20">
            <SearchIcon className="w-6 h-6 text-brand mr-4" />
            <input 
              autoFocus
              className="bg-transparent border-none outline-none text-xl w-full"
              placeholder="Search by name, actor, or genre..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {query ? (
          <div>
            <h2 className="text-2xl font-bold mb-8">Results for "{query}"</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {results.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
              {results.length === 0 && (
                <div className="col-span-full py-20 text-center opacity-50">
                  <p className="text-lg">No titles found. Try searching for something else.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Popular Searches</h2>
            <div className="flex flex-wrap gap-4">
              {['Action', 'Bollywood', 'Web Series', 'Anime', 'Urdu Dubbed', '4K Ultra HD'].map(tag => (
                <button 
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium transition-all"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
