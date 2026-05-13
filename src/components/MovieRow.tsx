import React from 'react';
import { Play, Plus, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Movie } from '../types';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className="bento-card flex-none w-48 md:w-64 aspect-video group cursor-pointer border-white/5 active:scale-95"
      onClick={() => navigate(`/watch/${movie.id}`)}
    >
      <img
        src={movie.thumbnail}
        alt={movie.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 p-4 w-full">
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-brand p-1.5 rounded-lg shadow-lg shadow-brand/20">
              <Play className="w-3 h-3 text-white fill-current" />
            </div>
            <div className="flex items-center gap-1 ml-auto bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/10">
              <Star className="w-3 h-3 text-yellow-500 fill-current" />
              <span className="text-[10px] font-bold">{movie.rating}</span>
            </div>
          </div>
          <h3 className="text-sm font-bold truncate mb-0.5 tracking-tight">{movie.title}</h3>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-brand font-black uppercase tracking-widest">{movie.type}</span>
            <span className="text-[10px] text-gray-400 font-medium">{movie.year} • {movie.duration}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface MovieRowProps {
  title: string;
  movies: Movie[];
}

export default function MovieRow({ title, movies }: MovieRowProps) {
  const rowRef = React.useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="px-4 md:px-12 py-8 group/row">
      <div className="flex items-center justify-between mb-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl md:text-2xl font-display font-black tracking-tight text-white uppercase italic">
            {title}
          </h2>
          <div className="w-12 h-1 bg-brand rounded-full" />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center border border-white/10"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center border border-white/10"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div
        ref={rowRef}
        className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-4"
      >
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
