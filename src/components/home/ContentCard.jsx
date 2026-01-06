import React, { useState } from 'react';
import { Play, Plus, Info } from 'lucide-react';

const ContentCard = ({ item }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="flex-none w-40 sm:w-48 md:w-56 lg:w-64 xl:w-72 cursor-pointer group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden rounded-lg transition-transform duration-300 group-hover:scale-105 group-hover:z-20 shadow-xl">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-56 sm:h-64 md:h-72 lg:h-80 object-cover"
        />
        
        <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-300 ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="text-white font-bold text-base lg:text-lg mb-2">{item.title}</h3>
            <div className="flex items-center gap-2 mb-3 text-xs lg:text-sm">
              <span className="text-green-400 font-semibold">★ {item.rating}</span>
              <span className="text-gray-300">•</span>
              <span className="text-gray-300">{item.year}</span>
              <span className="text-gray-300">•</span>
              <span className="text-gray-400">{item.type}</span>
            </div>
            <div className="flex gap-2">
              <button className="p-2 bg-white rounded-full hover:bg-gray-200 transition shadow-lg">
                <Play className="w-4 h-4 text-black" fill="black" />
              </button>
              <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition border border-white/30">
                <Plus className="w-4 h-4 text-white" />
              </button>
              <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition border border-white/30">
                <Info className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentCard;