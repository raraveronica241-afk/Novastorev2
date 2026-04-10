import React from 'react';
import { motion } from 'motion/react';
import { Game } from '../data/games';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface GameCardProps {
  game: Game;
}

export const GameCard: React.FC<GameCardProps> = ({ game }) => {
  return (
    <Link to={`/game/${game.id}`}>
      <motion.div 
        whileHover={{ y: -10 }}
        className="group relative glass rounded-3xl overflow-hidden aspect-3/4 cursor-pointer border border-slate-200 dark:border-white/5 hover:border-brand-primary/30 transition-all"
      >
        <div className="absolute inset-0 bg-linear-to-t from-slate-900 dark:from-brand-dark via-transparent to-transparent opacity-80 z-10" />
        <img 
          src={game.image} 
          alt={game.name} 
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 z-20 space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-brand-primary uppercase tracking-widest">{game.developer}</p>
              <h3 className="text-xl font-display font-bold text-white">{game.name}</h3>
            </div>
            <div className="bg-white/10 p-2 rounded-full backdrop-blur-md group-hover:bg-brand-primary group-hover:text-white transition-colors text-white">
              <ChevronRight className="w-5 h-5" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};
