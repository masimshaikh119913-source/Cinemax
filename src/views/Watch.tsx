import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Movie } from '../types';
import VideoPlayer from '../components/VideoPlayer';
import Navbar from '../components/Navbar';
import MovieRow from '../components/MovieRow';
import { Share2, Heart, Plus, Flag, MessageSquare } from 'lucide-react';

export default function Watch() {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Mock lookup for now, in real app fetch from DB
  useEffect(() => {
    const fetchMovie = async () => {
      // simulate fetch
      setTimeout(() => {
        setMovie({
          id: id || '1',
          title: 'Extraction II',
          description: 'Tyler Rake is back. Ready to take on his next mission after barely surviving his previous assignment.',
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
        });
        setLoading(false);
      }, 500);
    };
    fetchMovie();
  }, [id]);

  if (loading) return (
    <div className="h-screen bg-black flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!movie) return <div className="p-20 text-center">Movie not found</div>;

  return (
    <div className="min-h-screen bg-luxury">
      <Navbar />
      
      <div className="pt-20">
        <VideoPlayer url={movie.videoUrl} title={movie.title} />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 py-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-display font-black tracking-tight mb-2">{movie.title}</h1>
              <div className="flex items-center gap-4 text-sm font-medium text-gray-400">
                <span className="text-brand font-bold">{movie.rating} Rating</span>
                <span>{movie.year}</span>
                <span>{movie.duration}</span>
                <span className="bg-white/5 px-2 py-0.5 rounded uppercase text-[10px]">{movie.language}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl transition-all">
                <Heart className="w-4 h-4" />
                Like
              </button>
              <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl transition-all">
                <Share2 className="w-4 h-4" />
                Share
              </button>
              <button className="w-10 h-10 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-xl transition-all">
                <Flag className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl">
            <h3 className="text-lg font-bold mb-4">Synopsis</h3>
            <p className="text-gray-300 leading-relaxed overflow-hidden text-ellipsis line-clamp-4">
              {movie.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {movie.genre.map(g => (
                <span key={g} className="text-[10px] font-black uppercase tracking-widest bg-brand/10 text-brand px-3 py-1 rounded-full border border-brand/20">
                  {g}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-brand" />
              Comments (1.2k)
            </h3>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-700 flex-none" />
              <div className="flex-1">
                <textarea 
                  placeholder="Join the conversation..." 
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand/50 min-h-[100px]"
                />
                <button className="mt-2 bg-brand px-6 py-2 rounded-lg text-xs font-bold float-right">Post Comment</button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-xl font-bold border-l-4 border-brand pl-4">Suggested For You</h3>
          <div className="grid grid-cols-1 gap-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div 
                key={i}
                className="flex gap-4 group cursor-pointer"
                onClick={() => navigate(`/watch/${i}`)}
              >
                <div className="w-32 aspect-video rounded-lg overflow-hidden flex-none">
                  <img src={`https://picsum.photos/seed/${i + 10}/300/200`} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="text-sm font-bold group-hover:text-brand transition-colors line-clamp-1">Related Title {i}</h4>
                  <p className="text-[10px] text-gray-500 mt-1">2023 • 1h 45m</p>
                  <p className="text-[10px] text-brand/80 font-bold mt-1 uppercase">Recommended</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
