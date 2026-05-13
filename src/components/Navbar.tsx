import React, { useState, useEffect } from 'react';
import { Search, Bell, User, Menu, X, Play, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../lib/store';
import { auth, googleProvider } from '../lib/firebase';
import { signInWithPopup, signOut } from 'firebase/auth';
import { cn } from '../lib/utils';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, setUser, toggleSidebar } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const login = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <nav
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300 px-4 md:px-12 py-5 flex items-center justify-between border-b border-white/5',
        isScrolled ? 'bg-luxury/80 backdrop-blur-2xl' : 'bg-transparent'
      )}
    >
      <div className="flex items-center gap-12">
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-brand w-8 h-8 rounded-xl flex items-center justify-center shadow-lg shadow-brand/20">
            <Play className="w-4 h-4 text-white fill-current" />
          </div>
          <span className="text-xl font-display font-black tracking-tighter text-white">
            CINEMAX<span className="text-brand">ULTRA</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest text-gray-400">
          <Link to="/" className="hover:text-white transition-colors">Explorer</Link>
          <Link to="/series" className="hover:text-white transition-colors">Series</Link>
          <Link to="/movies" className="hover:text-white transition-colors">Movies</Link>
          <Link to="/anime" className="hover:text-white transition-colors">Anime</Link>
          <Link to="/live" className="hover:text-white transition-colors">Live TV</Link>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden sm:flex items-center bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2 gap-3 group focus-within:border-brand/40 transition-all">
          <Search className="w-4 h-4 text-gray-500 group-focus-within:text-brand transition-colors" />
          <input
            type="text"
            placeholder="Search titles, actors, genres..."
            className="bg-transparent border-none outline-none text-[12px] w-64 text-white placeholder:text-gray-500 font-medium"
            onFocus={() => navigate('/search')}
          />
        </div>

        <button className="text-gray-300 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
        </button>

        {user ? (
          <div className="group relative">
            <button className="flex items-center gap-2">
              <img
                src={user.photoURL || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'}
                alt="Profile"
                className="w-8 h-8 rounded-lg object-cover ring-2 ring-white/10"
              />
            </button>
            <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              <div className="glass rounded-xl p-2 w-48 shadow-2xl">
                <div className="px-3 py-2 border-bottom border-white/5 mb-2">
                  <p className="text-xs font-medium truncate">{user.displayName}</p>
                  <p className="text-[10px] text-gray-400 truncate">{user.email}</p>
                </div>
                <Link to="/profile" className="block px-3 py-2 text-xs hover:bg-white/5 rounded-lg transition-colors">Profile</Link>
                <Link to="/watchlist" className="block px-3 py-2 text-xs hover:bg-white/5 rounded-lg transition-colors">Watchlist</Link>
                <button
                  onClick={logout}
                  className="w-full text-left px-3 py-2 text-xs text-brand hover:bg-white/5 rounded-lg transition-colors"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={login}
            className="bg-brand hover:bg-brand/90 text-white text-sm font-semibold px-5 py-2 rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-brand/20 active:scale-95"
          >
            <LogIn className="w-4 h-4" />
            Sign In
          </button>
        )}

        <button onClick={toggleSidebar} className="md:hidden text-gray-300">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}
