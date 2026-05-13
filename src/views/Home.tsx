import React, { useState, useEffect } from 'react';
import { collection, query, getDocs, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Movie } from '../types';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import Navbar from '../components/Navbar';
import { Sparkles, Play, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

const MOCK_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Extraction II',
    description: 'After barely surviving his grievous wounds from his mission in Dhaka, Bangladesh, Tyler Rake is back, and his team is ready to take on their next mission.',
    thumbnail: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    type: 'movie',
    genre: ['Action', 'Thriller'],
    year: 2023,
    rating: 8.5,
    country: 'USA',
    language: 'English',
    duration: '2h 3m',
    createdAt: new Date(),
    isTrending: true
  },
  {
    id: '2',
    title: 'Demon Slayer',
    description: 'A family is attacked by demons and only two members survive - Tanjiro and his sister Nezuko, who is turning into a demon slowly.',
    thumbnail: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=2070&auto=format&fit=crop',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    type: 'anime',
    genre: ['Action', 'Fantasy'],
    year: 2022,
    rating: 9.1,
    country: 'Japan',
    language: 'Japanese',
    duration: '24 mins',
    createdAt: new Date(),
    isTrending: true
  },
  {
    id: '3',
    title: 'Squid Game',
    description: 'Hundreds of cash-strapped contestants accept an invitation to compete in children\'s games for a tempting prize, but the stakes are deadly.',
    thumbnail: 'https://images.unsplash.com/photo-1635398734273-0941d496a84f?q=80&w=2070&auto=format&fit=crop',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    type: 'series',
    genre: ['Action', 'Thriller', 'Drama'],
    year: 2021,
    rating: 8.0,
    country: 'South Korea',
    language: 'Korean',
    duration: '1h',
    createdAt: new Date()
  },
  {
    id: '4',
    title: 'Stranger Things',
    description: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
    thumbnail: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=2070&auto=format&fit=crop',
    videoUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    type: 'series',
    genre: ['Sci-Fi', 'Horror', 'Mystery'],
    year: 2016,
    rating: 8.7,
    country: 'USA',
    language: 'English',
    duration: '50m',
    createdAt: new Date()
  }
];

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>(MOCK_MOVIES);
  const [loading, setLoading] = useState(false);

  // In real app, fetch from Firestore
  /*
  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      const q = query(collection(db, 'movies'), limit(50));
      const snaps = await getDocs(q);
      const data = snaps.docs.map(doc => ({ id: doc.id, ...doc.data() } as Movie));
      if (data.length > 0) setMovies(data);
      setLoading(false);
    };
    fetchMovies();
  }, []);
  */

  const trending = movies.filter(m => m.isTrending);
  const actionMovies = movies.filter(m => m.genre.includes('Action'));
  const anime = movies.filter(m => m.type === 'anime');
  const series = movies.filter(m => m.type === 'series');

  return (
    <div className="relative min-h-screen pb-20 overflow-x-hidden">
      <Navbar />
      
      <main className="max-w-[1600px] mx-auto px-4 md:px-12 pt-32 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 h-auto lg:h-[700px]">
          {/* Main Hero Card */}
          <div className="bento-card lg:col-span-2 lg:row-span-2 group cursor-pointer">
            <img src={trending[0]?.thumbnail} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent p-8 flex flex-col justify-end">
              <span className="bg-brand text-white w-fit px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest mb-4">Must Watch</span>
              <h1 className="text-4xl md:text-5xl font-display font-black tracking-tighter mb-4">{trending[0]?.title}</h1>
              <p className="text-gray-300 text-sm max-w-lg mb-6 line-clamp-2">{trending[0]?.description}</p>
              <div className="flex gap-4">
                <button className="bg-brand px-6 py-3 rounded-xl font-bold flex items-center gap-2 text-sm shadow-xl shadow-brand/20 active:scale-95 transition-all">
                  <Play className="w-4 h-4 fill-current" /> Watch Now
                </button>
                <button className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-xl font-bold text-sm hover:bg-white/20 transition-all border border-white/10">
                  + Library
                </button>
              </div>
            </div>
          </div>

          {/* AI Recommendation Slot */}
          <div className="bento-card p-6 flex flex-col justify-end bg-linear-to-br from-indigo-950 via-luxury to-luxury lg:row-span-1">
            <div className="neon-text text-[10px] font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
              <Sparkles className="w-3 h-3" /> AI RECOMMENDATION
            </div>
            <h3 className="text-xl font-bold mb-1">Demon Slayer</h3>
            <p className="text-xs text-gray-500">Based on your love for Anime Action</p>
          </div>

          {/* Trending Slot */}
          <div className="bento-card group lg:row-span-1">
            <img src={movies[2]?.thumbnail} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors p-6 flex flex-col justify-end">
              <span className="text-[10px] text-gray-300 uppercase font-bold tracking-widest mb-1 italic opacity-80">#1 Top Trending</span>
              <h3 className="font-bold text-lg">{movies[2]?.title}</h3>
            </div>
          </div>

          {/* Live TV Rail */}
          <div className="bento-card lg:row-span-3 lg:col-span-1 p-6 flex flex-col gap-6 bg-white/[0.02]">
            <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center justify-between">
              Live TV Channels
              <span className="text-brand flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" /> Live</span>
            </h4>
            <div className="space-y-4">
              {[
                { name: 'Sky Sports F1', detail: 'Monaco GP Practice', color: 'bg-brand' },
                { name: 'HBO HD', detail: 'House of the Dragon', color: 'bg-gray-600' },
                { name: 'Netflix Live', detail: 'Stranger Things Marathon', color: 'bg-brand' },
                { name: 'Discovery 4K', detail: 'Our Planet II', color: 'bg-brand' }
              ].map((channel, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/20 transition-all cursor-pointer">
                  <div className={cn("w-2 h-2 rounded-full", channel.color)} />
                  <div>
                    <div className="text-[13px] font-bold">{channel.name}</div>
                    <div className="text-[11px] text-gray-500">{channel.detail}</div>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-auto text-center text-[10px] font-bold text-brand uppercase tracking-widest hover:underline">View 400+ Channels</button>
          </div>

          {/* Continue Watching */}
          <div className="bento-card lg:col-span-2 p-6 flex flex-col gap-4 bg-white/[0.02]">
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Continue Watching</h4>
              <span className="text-[10px] text-gray-500 font-bold">3 active sessions</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3 group cursor-pointer">
                <div className="relative aspect-video rounded-xl overflow-hidden">
                  <img src={movies[3]?.thumbnail} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all" alt="" />
                  <div className="absolute inset-0 bg-black/20" />
                </div>
                <div>
                  <div className="text-sm font-bold truncate">Stranger Things</div>
                  <div className="text-[10px] text-gray-500 uppercase font-bold mb-2">S4 : E08</div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-brand w-[65%]" />
                  </div>
                </div>
              </div>
              <div className="space-y-3 group cursor-pointer">
                <div className="relative aspect-video rounded-xl overflow-hidden">
                  <img src={movies[1]?.thumbnail} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all" alt="" />
                  <div className="absolute inset-0 bg-black/20" />
                </div>
                <div>
                  <div className="text-sm font-bold truncate">Demon Slayer</div>
                  <div className="text-[10px] text-gray-500 uppercase font-bold mb-2">S2 : E12</div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-brand w-[20%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Profiles / Add */}
          <div className="bento-card flex flex-col items-center justify-center p-6 bg-linear-to-br from-[#0f172a] to-[#1e1b4b] border-indigo-500/20 group cursor-pointer hover:border-indigo-500/50">
             <div className="w-12 h-12 rounded-full border border-dashed border-indigo-400/50 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
               <Plus className="w-6 h-6" />
             </div>
             <div className="mt-4 text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Add Profile</div>
          </div>
        </div>
        
        <div className="space-y-12">
          <MovieRow title="Trending Now" movies={trending} />
          <MovieRow title="Action Packed" movies={actionMovies} />
          <MovieRow title="Top Series" movies={series} />
          <MovieRow title="Anime Collection" movies={anime} />
          <MovieRow title="New Releases" movies={movies} />
        </div>
      </main>

      <footer className="mt-20 border-t border-white/5 py-12 px-12 opacity-50 text-center">
        <p className="text-sm">© 2026 CineMax Ultra. Built for premium streaming experience.</p>
      </footer>
    </div>
  );
}
