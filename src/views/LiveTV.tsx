import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import VideoPlayer from '../components/VideoPlayer';
import { Tv, Radio, Trophy, Newspaper, Music, Ghost } from 'lucide-react';
import { cn } from '../lib/utils';

const CHANNELS = [
  { id: '1', name: 'Sky Sports', category: 'Sports', logo: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=100&h=100&fit=crop', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' },
  { id: '2', name: 'HBO Live', category: 'Movies', logo: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=100&h=100&fit=crop', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' },
  { id: '3', name: 'BBC News', category: 'News', logo: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=100&h=100&fit=crop', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' },
  { id: '4', name: 'Cartoon Network', category: 'Kids', logo: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=100&h=100&fit=crop', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' },
];

const CATEGORIES = [
  { name: 'All', icon: Tv },
  { name: 'Sports', icon: Trophy },
  { name: 'Movies', icon: Radio },
  { name: 'News', icon: Newspaper },
  { name: 'Kids', icon: Ghost },
];

export default function LiveTV() {
  const [selectedChannel, setSelectedChannel] = useState(CHANNELS[0]);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredChannels = activeCategory === 'All' 
    ? CHANNELS 
    : CHANNELS.filter(c => c.category === activeCategory);

  return (
    <div className="min-h-screen bg-luxury">
      <Navbar />
      
      <div className="pt-24 px-4 md:px-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="bento-card aspect-video border-brand/20 shadow-2xl shadow-brand/10">
            <VideoPlayer url={selectedChannel.url} title={`Live: ${selectedChannel.name}`} />
          </div>
          
          <div className="flex items-center justify-between p-8 bento-card">
            <div className="flex items-center gap-8">
              <div className="w-20 h-20 rounded-2xl overflow-hidden bento-card border-white/10 ring-4 ring-white/5">
                <img src={selectedChannel.logo} className="w-full h-full object-cover" />
              </div>
              <div>
                <h1 className="text-3xl font-display font-black tracking-tight">{selectedChannel.name}</h1>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-2 bg-brand/10 px-3 py-1 rounded-full border border-brand/20">
                    <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                    <span className="text-brand font-black text-[10px] uppercase tracking-widest">Live Now</span>
                  </div>
                  <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">1080p Crystal Clear</span>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="bg-white/5 hover:bg-white/10 px-8 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all glass">Report</button>
              <button className="bg-brand px-8 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all shadow-lg shadow-brand/20 active:scale-95">Favorite</button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
            {CATEGORIES.map(cat => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={cn(
                  "flex items-center gap-2 px-5 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border",
                  activeCategory === cat.name 
                    ? "bg-brand border-brand text-white shadow-xl shadow-brand/20 translate-y-[-2px]" 
                    : "bg-white/5 border-white/10 text-gray-500 hover:text-white"
                )}
              >
                <cat.icon className="w-3 h-3" />
                {cat.name}
              </button>
            ))}
          </div>

          <div className="bento-card border-white/5 p-4 h-[650px] overflow-y-auto space-y-3 no-scrollbar">
            <h3 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] px-2 mb-6 flex items-center justify-between">
              Channel Guide
              <span className="text-[8px] bg-brand text-white px-2 py-0.5 rounded">ULTRA HQ</span>
            </h3>
            {filteredChannels.map(channel => (
              <button
                key={channel.id}
                onClick={() => setSelectedChannel(channel)}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-2xl transition-all border group text-left",
                  selectedChannel.id === channel.id 
                    ? "bg-white/10 border-brand/50 shadow-inner translate-x-2" 
                    : "bg-white/5 border-transparent hover:border-white/10"
                )}
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden flex-none border border-white/5">
                  <img src={channel.logo} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h4 className={cn("text-sm font-bold transition-colors mb-0.5", selectedChannel.id === channel.id ? "text-brand" : "text-white")}>{channel.name}</h4>
                  <p className="text-[10px] text-gray-500 font-bold tracking-wide">Streaming HQ • {channel.category}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
