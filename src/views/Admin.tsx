import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Upload, Plus, Trash2, LayoutDashboard, Film, Users, BarChart } from 'lucide-react';
import { cn } from '../lib/utils';
import { useStore } from '../lib/store';
import { Navigate } from 'react-router-dom';

export default function Admin() {
  const { isAdmin } = useStore();
  const [loading, setLoading] = useState(false);
  const [movieData, setMovieData] = useState({
    title: '',
    description: '',
    thumbnail: '',
    videoUrl: '',
    type: 'movie',
    genre: '',
    year: new Date().getFullYear(),
    rating: 0,
    duration: '',
    country: '',
    language: ''
  });

  if (!isAdmin) return <Navigate to="/" replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, 'movies'), {
        ...movieData,
        genre: movieData.genre.split(',').map(g => g.trim()),
        createdAt: serverTimestamp()
      });
      alert('Content uploaded successfully!');
      setMovieData({
        title: '', description: '', thumbnail: '', videoUrl: '',
        type: 'movie', genre: '', year: new Date().getFullYear(),
        rating: 0, duration: '', country: '', language: ''
      });
    } catch (error) {
      console.error(error);
      alert('Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-luxury flex">
      <Navbar />
      
      {/* Sidebar */}
      <aside className="w-64 bg-black/40 border-r border-white/5 pt-24 px-4 flex flex-col gap-2">
        <button className="flex items-center gap-3 p-3 bg-brand text-white rounded-xl text-sm font-bold">
          <LayoutDashboard className="w-4 h-4" /> Dashboard
        </button>
        <button className="flex items-center gap-3 p-3 hover:bg-white/5 text-gray-400 rounded-xl text-sm font-bold transition-all">
          <Film className="w-4 h-4" /> Content Manager
        </button>
        <button className="flex items-center gap-3 p-3 hover:bg-white/5 text-gray-400 rounded-xl text-sm font-bold transition-all">
          <Users className="w-4 h-4" /> User Base
        </button>
        <button className="flex items-center gap-3 p-3 hover:bg-white/5 text-gray-400 rounded-xl text-sm font-bold transition-all">
          <BarChart className="w-4 h-4" /> Analytics
        </button>
      </aside>

      <main className="flex-1 pt-24 px-8 md:px-12 overflow-y-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-display font-black tracking-tight">CineMax <span className="text-brand">Studio</span></h1>
            <p className="text-gray-400 mt-2 text-sm">Welcome back, Administrator. Ready to release new content?</p>
          </div>
          <div className="flex gap-4">
            <div className="glass px-6 py-3 rounded-2xl">
              <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Active Streams</p>
              <p className="text-2xl font-black">1.2k</p>
            </div>
            <div className="glass px-6 py-3 rounded-2xl">
              <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Total Movies</p>
              <p className="text-2xl font-black">450+</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <section className="glass p-8 rounded-3xl border-brand/20">
            <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
              <Upload className="w-5 h-5 text-brand" />
              Upload New Title
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 px-1">Title</label>
                  <input required className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:border-brand transition-all" value={movieData.title} onChange={e => setMovieData({...movieData, title: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 px-1">Type</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:border-brand" value={movieData.type} onChange={e => setMovieData({...movieData, type: e.target.value})}>
                    <option value="movie">Movie</option>
                    <option value="series">Series</option>
                    <option value="anime">Anime</option>
                    <option value="cartoon">Cartoon</option>
                  </select>
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-gray-500 px-1">Description</label>
                <textarea required className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:border-brand min-h-[100px]" value={movieData.description} onChange={e => setMovieData({...movieData, description: e.target.value})} />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 px-1">Thumbnail URL</label>
                  <input required className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm" value={movieData.thumbnail} onChange={e => setMovieData({...movieData, thumbnail: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 px-1">Video Stream URL</label>
                  <input required className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm" value={movieData.videoUrl} onChange={e => setMovieData({...movieData, videoUrl: e.target.value})} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 px-1">Genre (Comma separated)</label>
                  <input className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm" value={movieData.genre} onChange={e => setMovieData({...movieData, genre: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 px-1">Rating</label>
                  <input type="number" step="0.1" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm" value={movieData.rating} onChange={e => setMovieData({...movieData, rating: parseFloat(e.target.value)})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 px-1">Duration</label>
                  <input className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm" placeholder="e.g. 2h 15m" value={movieData.duration} onChange={e => setMovieData({...movieData, duration: e.target.value})} />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-brand hover:bg-brand/90 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-lg shadow-brand/20 disabled:opacity-50"
              >
                {loading ? 'Uploading...' : <><Plus className="w-5 h-5" /> Launch Content</>}
              </button>
            </form>
          </section>

          <section className="space-y-8">
            <h2 className="text-xl font-bold flex items-center gap-3">
              <Trash2 className="w-5 h-5 text-gray-500" />
              Recent Activities
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="glass p-4 rounded-2xl flex items-center gap-4">
                  <div className="w-16 h-10 rounded-lg bg-white/5 overflow-hidden">
                    <img src={`https://picsum.photos/seed/${i+100}/200/100`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold">New release added: "Global Pursuit {i}"</p>
                    <p className="text-[10px] text-gray-500 mt-1">2 mins ago • Added by Admin</p>
                  </div>
                  <button className="p-2 text-gray-500 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
