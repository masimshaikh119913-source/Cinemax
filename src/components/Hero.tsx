import React, { useState, useEffect } from 'react';
import { Play, Info, Plus, Star, Calendar, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Movie } from '../types';
import { useNavigate } from 'react-router-dom';

interface HeroProps {
  movies: Movie[];
}

export default function Hero({ movies }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (movies.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % movies.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [movies]);

  if (movies.length === 0) return <div className="h-[90vh] bg-neutral-900 animate-pulse" />;

  const currentMovie = movies[currentIndex];

  return (
    <div className="relative h-[95vh] w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMovie.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {/* Backdrop Image */}
          <div className="absolute inset-0">
            <img
              src={currentMovie.thumbnail}
              alt={currentMovie.title}
              className="w-full h-full object-cover scale-105"
            />
            {/* Gradients to blend */}
            <div className="absolute inset-0 bg-linear-to-r from-black via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-linear-to-t from-luxury via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="relative h-full flex flex-col justify-center px-4 md:px-12 pt-20 max-w-3xl">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="bg-brand/20 text-brand border border-brand/50 px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">
                Trending Now
              </span>
              <div className="flex items-center gap-1.5 text-yellow-400">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-bold">{currentMovie.rating}</span>
              </div>
              <span className="text-gray-400 text-sm">•</span>
              <span className="text-gray-300 text-sm">{currentMovie.year}</span>
              <span className="text-gray-400 text-sm">•</span>
              <span className="text-gray-300 text-sm">{currentMovie.duration}</span>
            </motion.div>

            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-5xl md:text-7xl font-display font-black mb-4 tracking-tighter"
            >
              {currentMovie.title}
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-lg text-gray-300 mb-8 line-clamp-3 leading-relaxed max-w-2xl"
            >
              {currentMovie.description}
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => navigate(`/watch/${currentMovie.id}`)}
                className="bg-white text-black hover:bg-white/90 px-8 py-3.5 rounded-xl flex items-center gap-3 font-bold transition-all active:scale-95"
              >
                <Play className="w-5 h-5 fill-current" />
                Watch Now
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/10 px-8 py-3.5 rounded-xl flex items-center gap-3 font-bold transition-all active:scale-95">
                <Plus className="w-5 h-5" />
                Add to List
              </button>
              <button
                onClick={() => navigate(`/movie/${currentMovie.id}`)}
                className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all text-white"
              >
                <Info className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 right-12 flex flex-col gap-3">
        {movies.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={cn(
              "w-1 transition-all duration-300",
              currentIndex === idx ? "h-8 bg-brand" : "h-3 bg-white/20"
            )}
          />
        ))}
      </div>
    </div>
  );
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}
