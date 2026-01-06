import React from 'react';
import { Play, Info } from 'lucide-react';
import { HERO_CONTENT } from '../../data/mockData';

const Hero = () => {
  return (
    <div className="relative h-[70vh] sm:h-[80vh] lg:h-screen">
      <div className="absolute inset-0">
        <img
          src={HERO_CONTENT.image}
          alt={HERO_CONTENT.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>
      
      <div className="relative h-full flex items-center px-4 sm:px-6 lg:px-12 max-w-[1920px] mx-auto">
        <div className="max-w-xl lg:max-w-2xl pt-16 lg:pt-0">
          <div className="flex items-center gap-3 mb-4 text-sm">
            <span className="px-2 py-1 bg-red-600 text-white font-semibold rounded">{HERO_CONTENT.rating}</span>
            <span className="text-gray-300">{HERO_CONTENT.year}</span>
            <span className="text-gray-300">•</span>
            <span className="text-gray-300">{HERO_CONTENT.seasons}</span>
          </div>
          
          <h1 className="text-white text-4xl sm:text-5xl lg:text-7xl font-bold mb-4 lg:mb-6 leading-tight">
            {HERO_CONTENT.title}
          </h1>
          
          <p className="text-gray-300 text-sm lg:text-lg mb-3 lg:mb-4">
            {HERO_CONTENT.genre}
          </p>
          
          <p className="text-white text-base lg:text-lg mb-6 lg:mb-8 leading-relaxed max-w-lg">
            {HERO_CONTENT.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 lg:gap-4">
            <button className="flex items-center justify-center gap-2 bg-white text-black px-6 lg:px-8 py-3 lg:py-3.5 rounded font-semibold text-base lg:text-lg hover:bg-gray-200 transition shadow-lg">
              <Play className="w-5 h-5 lg:w-6 lg:h-6" fill="black" />
              Play Now
            </button>
            <button className="flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm text-white px-6 lg:px-8 py-3 lg:py-3.5 rounded font-semibold text-base lg:text-lg hover:bg-white/30 transition border border-white/30">
              <Info className="w-5 h-5 lg:w-6 lg:h-6" />
              More Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;