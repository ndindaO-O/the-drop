
'use client'; // This must be a client component for the carousel interaction

import { useState } from 'react';
import Image from 'next/image';
import { Play, Flame, ChevronLeft, ChevronRight, Zap } from 'lucide-react';

// 1. Simulated Data for Kenyan Themes
// Replace these image URLs with actual vibrant music imagery
const kenyanThemes = [
  {
    id: 1,
    title: "Gengetone Street Party",
    artist: "Matata & Friends",
    imageUrl: "https://images.unsplash.com/photo-1599709668383-f2369651a5c6?q=80&w=600&auto=format&fit=crop", 
    tag: "High Energy",
    listeners: "1.2k Live"
  },
  {
    id: 2,
    title: "The Amapiano Influence - KE",
    artist: "Azawi & Sauti Sol",
    imageUrl: "https://images.unsplash.com/photo-1610444539860-252a11f267a5?q=80&w=600&auto=format&fit=crop",
    tag: "Vibe",
    listeners: "890 Live"
  },
  {
    id: 3,
    title: "Vuka 2026: Gen Z Anthem Drop",
    artist: "Boutross & Maandy",
    imageUrl: "https://images.unsplash.com/photo-1549497538-303791108f94?q=80&w=600&auto=format&fit=crop",
    tag: "Trending",
    listeners: "2.1k Live"
  },
  {
    id: 4,
    title: "Benga Revival Session",
    artist: "Various Artists",
    imageUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=600&auto=format&fit=crop",
    tag: "Classic Remix",
    listeners: "310 Live"
  },
   {
    id: 5,
    title: "Nairobi R&B Sunset Listen",
    artist: "Xenia Manasseh",
    imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop",
    tag: "Chill",
    listeners: "650 Live"
  },
];

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % kenyanThemes.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + kenyanThemes.length) % kenyanThemes.length);
  };

  return (
    <main className="min-h-screen bg-black text-neutral-100 p-6 md:p-12">
      
      {/* --- HEADER SECTION --- */}
      <header className="flex items-center justify-between pb-10 border-b border-neutral-800 mb-10">
        <div className="flex items-center gap-3">
          <div className="bg-green-600 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl text-black">
            🇰🇪
          </div>
          <h1 className="text-4xl font-extrabold tracking-tighter text-white">
            THE <span className="text-green-500">DROP</span>
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-neutral-400 text-sm hidden md:inline">254 Music Hub</span>
          <button className="bg-red-600 text-white font-bold px-6 py-2 rounded-full flex items-center gap-2 hover:bg-red-500 transition">
            <Zap size={18} />
            Go Live
          </button>
        </div>
      </header>

      {/* --- LIVE NOW SECTION --- */}
      <section className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <Flame className="text-red-500 animate-pulse" size={28} />
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            Live Listening Parties
          </h2>
          <span className="bg-red-950 text-red-300 text-xs font-bold px-3 py-1 rounded-full">
            Happening Now in Kenya
          </span>
        </div>

        {/* --- CAROUSEL CONTAINER --- */}
        <div className="relative group">
          
          {/* Navigation Buttons */}
          <button 
  type="button"
  onClick={prevSlide}
  aria-label="Previous slide"
  className="absolute left-[-20px] top-1/2 -translate-y-1/2 z-10 bg-neutral-800/80 p-3 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 focus:outline-none focus:ring-2 focus:ring-green-500"
>
  <ChevronLeft size={24} />
</button>
          <button 
  type="button"
  onClick={nextSlide}
  aria-label="Next slide"
  className="absolute right-[-20px] top-1/2 -translate-y-1/2 z-10 bg-neutral-800/80 p-3 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 focus:outline-none focus:ring-2 focus:ring-green-500"
>
  <ChevronRight size={24} />
</button>

          {/* Carousel Track */}
          <div className="overflow-hidden rounded-xl">
            <div 
              className="flex gap-6 transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 280}px)` }} // Adjust 280px to match card width + gap
            >
              
              {kenyanThemes.map((theme) => (
                // --- THE CARDS ---
                <div key={theme.id} className="w-[260px] flex-shrink-0 bg-neutral-900 rounded-xl overflow-hidden border border-neutral-800 group/card transition hover:border-green-800 hover:shadow-2xl hover:shadow-green-950/20">
                  <div className="relative h-44 overflow-hidden">
                    {/* <Image
                      src={theme.imageUrl} 
                      alt={theme.title} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover/card:scale-110" 
                    /> */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <span className="absolute top-3 left-3 bg-black/60 text-green-300 text-xs font-mono font-bold px-3 py-1 rounded-full border border-green-900/50">
                      {theme.tag}
                    </span>
                    <button 
  type="button"
  aria-label="Play listening party" 
  className="absolute bottom-[-20px] right-4 bg-green-500 text-black p-4 rounded-full shadow-lg opacity-0 group-hover/card:opacity-100 group-hover/card:bottom-4 transition-all duration-300 hover:bg-green-400 flex items-center justify-center"
>
  <Play fill="black" size={20} />
</button>
                  </div>
                  
                  <div className="p-5">
                    <h3 className="font-bold text-lg text-white mb-1 leading-tight line-clamp-2">
                      {theme.title}
                    </h3>
                    <p className="text-neutral-400 text-sm mb-4">{theme.artist}</p>
                    
                    <div className="flex items-center justify-between text-xs border-t border-neutral-800 pt-3">
                      <span className="text-red-400 font-medium flex items-center gap-1">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        </span>
                        {theme.listeners}
                      </span>
                      <span className="text-neutral-600">🇰🇪</span>
                    </div>
                  </div>
                </div>
              ))}
              
            </div>
          </div>
        </div>
      </section>

      {/* --- UPCOMING DROPS SECTION --- */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6 tracking-tight">Upcoming Drops</h2>
        <div className="space-y-4">
          {[1, 2].map(i => (
            <div key={i} className="bg-neutral-900 p-5 rounded-xl border border-neutral-800 flex items-center justify-between gap-4">
                <div className='flex items-center gap-4'>
                    <div className='w-16 h-16 bg-neutral-800 rounded-md flex items-center justify-center font-bold text-2xl text-neutral-600'>254</div>
                    <div>
                        <h4 className="font-semibold text-white">Vybz Radio Collab Party</h4>
                        <p className="text-sm text-neutral-500">Scheduled: April 20th, 8:00 PM EAT</p>
                    </div>
                </div>
              <button className="border border-green-800 text-green-400 text-sm font-semibold px-5 py-2 rounded-full hover:bg-green-950">
                Remind Me
              </button>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}