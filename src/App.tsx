/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  MapPin, 
  Play, 
  Pause, 
  Calendar, 
  Clock, 
  Instagram,
  Smartphone,
  ChevronDown,
  Sparkles,
  Volume2,
  VolumeX,
  Flower2
} from 'lucide-react';

// --- Components ---

const Section = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <motion.section 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className={`py-12 px-6 ${className}`}
  >
    {children}
  </motion.section>
);

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize and manage audio
  useEffect(() => {
    audioRef.current = new Audio('https://www.image2url.com/r2/default/audio/1777532350142-843166f7-08f3-4c84-a5b3-44209be318dd.mp3');
    audioRef.current.loop = true;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Sync isPlaying and isMuted state with audio element
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(err => console.log("Audio play blocked:", err));
      } else {
        audioRef.current.pause();
      }
      audioRef.current.muted = isMuted;
    }
  }, [isPlaying, isMuted]);

  // Handle "Tap to Open"
  const handleOpen = () => {
    setIsOpen(true);
    setIsPlaying(true);
  };

  return (
    <div className={`min-h-screen ${isOpen ? 'bg-[#1A0F0B] text-amber-100' : 'bg-[#FCF9F3] text-[#1F2937]'} font-sans transition-colors duration-1000 overflow-x-hidden selection:bg-[#7C2D12]/10`}>
      
      {/* 1. Splash Screen / Envelope (Premium Light Opening) */}
      <AnimatePresence>
        {!isOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden select-none bg-[#FAF7F2]">
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-100/50 via-transparent to-transparent" />
            
            {/* Animated Light Particles */}
            <div className="absolute inset-0">
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ 
                    x: Math.random() * 100 + "%", 
                    y: Math.random() * 100 + "%",
                    opacity: Math.random() * 0.4 + 0.1,
                    scale: Math.random() * 0.5 + 0.5
                  }}
                  animate={{ 
                    y: [null, "-20%", "120%"],
                    opacity: [0.1, 0.4, 0.1]
                  }}
                  transition={{ 
                    duration: Math.random() * 10 + 10, 
                    repeat: Infinity, 
                    ease: "linear",
                    delay: Math.random() * -20
                  }}
                  className="absolute w-1 h-1 bg-amber-600/20 rounded-full blur-[1px]"
                />
              ))}
            </div>

            {/* SVG ClipPath Definitions */}
            <svg className="absolute w-0 h-0" aria-hidden="true">
              <defs>
                <clipPath id="hourglassTop" clipPathUnits="objectBoundingBox">
                  <path d="M0,0 L1,0 L1,0 C0.8,0.2 0.65,0.5 0.5,1 C0.35,0.5 0.2,0.2 0,0 Z" />
                </clipPath>
                <clipPath id="hourglassBottom" clipPathUnits="objectBoundingBox">
                  <path d="M0.5,0 C0.65,0.5 0.8,0.8 1,1 L0,1 C0.2,0.8 0.35,0.5 0.5,0 Z" />
                </clipPath>
              </defs>
            </svg>

            {/* Global Falling Elements for Splash */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={`splash-falling-${i}`}
                  initial={{ 
                    x: Math.random() * 100 + "%", 
                    y: -100,
                    opacity: 0,
                    rotate: Math.random() * 360,
                    scale: Math.random() * 0.4 + 0.4
                  }}
                  animate={{ 
                    y: "115vh",
                    opacity: [0, 0.3, 0.3, 0],
                    rotate: Math.random() * 720,
                    x: (Math.random() - 0.5) * 100 + (Math.random() * 100) + "%"
                  }}
                  transition={{ 
                    duration: Math.random() * 8 + 8, 
                    repeat: Infinity, 
                    ease: "linear",
                    delay: Math.random() * -15
                  }}
                  className="absolute text-[#7C2D12]/20"
                >
                  {i % 3 === 0 ? <Flower2 size={32} /> : <Heart size={28} className="fill-current" />}
                </motion.div>
              ))}
            </div>

            {/* Top curtain */}
            <motion.div 
              key="top-curtain"
              initial={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }}
              className="absolute top-0 left-0 w-full h-[50.1%] z-10 flex flex-col items-center justify-center pt-24"
            >
              <motion.div 
                initial={{ scaleX: 2, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1.8, ease: "easeOut" }}
                className="absolute inset-0 shadow-[0_5px_20px_rgba(0,0,0,0.05)]" 
                style={{ 
                  clipPath: 'url(#hourglassTop)', 
                  background: 'linear-gradient(180deg, #F3E5D8 0%, #FAF7F2 100%)' 
                }}
              />
              
            </motion.div>

            {/* Bottom curtain */}
            <motion.div 
              key="bottom-curtain"
              initial={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }}
              className="absolute bottom-0 left-0 w-full h-[50.1%] z-10 flex flex-col items-center justify-center pb-24"
            >
              <motion.div 
                initial={{ scaleX: 2, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1.8, ease: "easeOut" }}
                className="absolute inset-0 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]" 
                style={{ 
                  clipPath: 'url(#hourglassBottom)', 
                  background: 'linear-gradient(0deg, #F3E5D8 0%, #FAF7F2 100%)' 
                }}
              />
              
              {/* Symmetrical Icons */}
              <div className="relative z-20 flex flex-col items-center -mt-80">
                <span className="text-6xl font-serif text-[#7C2D12] drop-shadow-sm">ॐ</span>
                <p className="text-[11px] uppercase tracking-[0.5em] text-[#7C2D12]/70 mt-4 font-bold drop-shadow-sm">|| ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ ||</p>
              </div>

              <div className="relative mt-auto flex flex-col items-center w-full z-20 pt-20">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 mb-2">An Invite Crafted By</p>
                <h1 className="text-2xl font-serif italic text-gray-300">Aamantran</h1>
              </div>
            </motion.div>

            {/* The Tap to Open Seal (Center point) */}
            <div className="absolute inset-0 flex items-center justify-center z-30">
              <motion.button
                key="seal"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0, y: 50, rotate: -15 }}
                transition={{ 
                  scale: { duration: 0.8, ease: "easeOut" },
                  opacity: { duration: 0.5 },
                  exit: { duration: 0.6, ease: "backIn" }
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleOpen}
                className="group relative flex items-center justify-center"
              >
                <div className="relative w-40 h-40 md:w-52 md:h-52 flex items-center justify-center cursor-pointer transition-transform duration-300">
                  <img 
                    src="https://www.image2url.com/r2/default/images/1777476682857-b3a59af6-eb50-49f5-9d47-3d936b658942.png" 
                    alt="Tap to Open" 
                    className="w-full h-full object-contain drop-shadow-[0_10px_35px_rgba(124,45,18,0.25)]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Pulse animations */}
                <motion.div 
                  animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-[#7C2D12] rounded-full -z-10 blur-xl font-bold" 
                />
                <motion.div 
                  animate={{ scale: [1, 1.6, 1], opacity: [0.15, 0, 0.15] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 border-2 border-[#7C2D12]/20 rounded-full -z-10" 
                />
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="absolute -bottom-16 whitespace-nowrap text-[11px] font-bold tracking-[0.4em] text-[#7C2D12]/60 uppercase"
                >
                  Tap to unveil
                </motion.div>
              </motion.button>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Main Invitation Content (Dark Theme After Opening) */}
      <div className={`transition-opacity duration-1000 ${isOpen ? 'opacity-100' : 'opacity-0'} ${!isOpen ? 'hidden' : 'block'}`}>
        
        {/* Floating Controls */}
        <div className="fixed top-6 right-6 z-40 flex items-center gap-4">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMuted(!isMuted)}
            className="w-12 h-12 bg-white/5 backdrop-blur-md rounded-full flex items-center justify-center text-amber-200 border border-white/10 hover:bg-white/10 transition-colors shadow-2xl"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </motion.button>
        </div>
        
        {/* Global Particles / Bokeh / Falling Elements for Dark Theme */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {/* Animated Gradient Glows */}
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
              x: [-20, 20, -20],
              y: [-20, 20, -20]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-amber-900/20 blur-[120px]"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.05, 0.15, 0.05],
              x: [20, -20, 20],
              y: [20, -20, 20]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] rounded-full bg-rose-900/10 blur-[120px]"
          />

          {/* Top Left & Right Large Ornamental Clusters */}
          <div className="absolute top-0 left-0 w-full h-full flex justify-between px-4 pt-4 opacity-20">
            <motion.div 
              animate={{ rotate: [0, 5, 0] }} 
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="flex gap-2"
            >
              <Heart size={80} className="fill-current text-rose-300" />
              <Flower2 size={60} className="text-amber-300 mt-10 -ml-4" />
            </motion.div>
            <motion.div 
              animate={{ rotate: [0, -5, 0] }} 
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="flex gap-2"
            >
              <Flower2 size={60} className="text-amber-300 mt-10 -mr-4" />
              <Heart size={80} className="fill-current text-rose-300" />
            </motion.div>
          </div>

          {/* Bobbing Hearts (Up and Down) - Scattered everywhere */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={`bobbing-${i}`}
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%",
                opacity: 0,
                scale: Math.random() * 0.4 + 0.3
              }}
              animate={{ 
                y: [0, -40, 0],
                opacity: [0, 0.4, 0]
              }}
              transition={{ 
                y: {
                  duration: Math.random() * 3 + 2, 
                  repeat: Infinity, 
                  ease: "easeInOut"
                },
                opacity: {
                  duration: Math.random() * 4 + 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                delay: Math.random() * -10
              }}
              className="absolute text-rose-400/20"
            >
              <Heart size={40} className="fill-current" />
            </motion.div>
          ))}

          {/* Dense Falling Hearts and Flowers - Rain Effect (Larger Sizes) */}
          {[...Array(80)].map((_, i) => (
            <motion.div
              key={`falling-${i}`}
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: -100,
                opacity: 0,
                rotate: Math.random() * 360,
                scale: Math.random() * 0.4 + 0.6
              }}
              animate={{ 
                y: "115vh",
                opacity: [0, 0.5, 0.5, 0],
                rotate: Math.random() * 1080,
                x: (Math.random() - 0.5) * 150 + (Math.random() * 100) + "%"
              }}
              transition={{ 
                duration: Math.random() * 10 + 6, 
                repeat: Infinity, 
                ease: "linear",
                delay: Math.random() * -30
              }}
              className="absolute text-rose-400/30"
            >
              {i % 4 === 0 ? <Flower2 size={72} /> : <Heart size={64} className="fill-current" />}
            </motion.div>
          ))}

          {/* Sparkles */}
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%",
                opacity: Math.random() * 0.4,
                scale: Math.random() * 0.5 + 0.2
              }}
              animate={{ 
                y: ["0%", "-10%", "100%"],
                opacity: [0, 0.4, 0],
                rotate: 360
              }}
              transition={{ 
                duration: Math.random() * 20 + 20, 
                repeat: Infinity, 
                ease: "linear",
                delay: Math.random() * -40
              }}
              className="absolute w-1 h-1 bg-amber-200 rounded-full blur-[0.5px]"
            />
          ))}
        </div>
        {/* Floating Audio Controls */}
        <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-3">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 bg-white/90 backdrop-blur shadow-lg rounded-full flex items-center justify-center text-[#7C2D12] border border-[#7C2D12]/20"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
          </motion.button>
        </div>

        {/* Hero Section */}
        <Section className="relative pt-20 pb-0 flex flex-col items-center text-center">
          <div className="absolute top-0 left-0 w-full h-80 bg-gradient-to-b from-amber-900/10 to-transparent -z-10" />
          
          <div className="mb-10 w-full max-w-[420px] px-4">
             <div className="relative inline-block">
                <div className="w-8 h-px bg-amber-400 absolute -left-12 top-1/2" />
                <div className="w-8 h-px bg-amber-400 absolute -right-12 top-1/2" />
                <span className="text-xs uppercase tracking-[0.4em] text-amber-400 font-bold">The Wedding Invite</span>
             </div>
          </div>

          {/* Couple Image Placeholder */}
          <div className="w-full max-w-[400px] aspect-[4/5] bg-gray-200 rounded-2xl overflow-hidden shadow-2xl relative mb-12 border-[1px] border-white/20">
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80" 
              alt="The Couple"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-10 left-10 text-left z-20">
              <h1 className="text-4xl md:text-5xl font-serif text-white mb-2 italic">
                Simranjeet <br /> & Rashmeet
              </h1>
              <p className="text-white/80 text-sm font-medium tracking-[0.3em] uppercase">28 April 2026</p>
            </div>
          </div>

          <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400 mb-8">#SimranHasTieTheKnot</p>
          
          <div className="w-24 h-px bg-gray-200 mb-8" />
        </Section>

        {/* Blessing Section */}
        <Section className="text-center max-w-lg mx-auto">
          <div className="mb-8 flex justify-center items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
             <div className="w-2.5 h-2.5 rounded-full border border-amber-400" />
             <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          </div>
          <div className="text-sm font-serif italic text-amber-100/70 leading-relaxed mb-6 px-10">
            "With the beatific blessings of our ancestors, we joyfully invite you to celebrate our beloved grandson's wedding."
          </div>
          <h2 className="text-lg font-bold tracking-[0.2em] text-amber-400 uppercase">Forever Begins Here</h2>
        </Section>

        {/* Groom & Bride Profiles */}
        <Section className="space-y-16 py-16 bg-white/5 backdrop-blur-sm">
          {/* Groom */}
          <div className="flex flex-col items-center">
            <div className="relative group">
               <div className="absolute inset-0 bg-amber-400/10 rounded-full scale-110 blur-xl group-hover:bg-amber-400/20 transition-colors" />
               <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-[#2D1B16] shadow-xl mb-6">
                 <img src="https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="Groom" />
               </div>
            </div>
            <h3 className="text-2xl font-serif mb-2 italic text-amber-100">Simranjeet Singh Arora</h3>
            <p className="text-[11px] text-amber-100/40 uppercase tracking-widest text-center leading-loose">
              (S/O Harvinder Singh Arora <br /> & Smt. Simranjeet Kaur)
            </p>
          </div>

          <div className="flex justify-center items-center gap-4">
             <div className="h-px w-12 bg-white/10" />
             <span className="text-5xl font-serif italic text-amber-400/20">&</span>
             <div className="h-px w-12 bg-white/10" />
          </div>

          {/* Bride */}
          <div className="flex flex-col items-center">
             <div className="relative group">
                <div className="absolute inset-0 bg-amber-400/10 rounded-full scale-110 blur-xl group-hover:bg-amber-400/20 transition-colors" />
                <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-[#2D1B16] shadow-xl mb-6">
                  <img src="https://images.unsplash.com/photo-1595776613215-fe04b78de7d0?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="Bride" />
                </div>
             </div>
            <h3 className="text-2xl font-serif mb-2 italic text-amber-100">Rashmeet Kaur Groover</h3>
            <p className="text-[11px] text-amber-100/40 uppercase tracking-widest text-center leading-loose">
              (D/O Ravinder Singh Groover <br /> & Smt. Harjas Kaur)
            </p>
          </div>
        </Section>

        {/* Countdown */}
        <Section className="bg-[#1F2937] text-white py-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          <p className="relative z-10 text-[10px] uppercase tracking-[0.4em] mb-10 font-bold opacity-70">The wait is over, countdown begins</p>
          <div className="relative z-10 flex justify-center items-center flex-col">
            <span className="text-9xl md:text-[12rem] font-serif leading-none italic text-[#FCF9F3]">9</span>
            <p className="text-[14px] uppercase tracking-[0.5em] mt-8 opacity-70 font-bold">Days to go</p>
          </div>
        </Section>

        {/* Video Placeholder */}
        <Section className="py-0 -mt-12 overflow-visible z-20">
          <div className="max-w-md mx-auto aspect-video bg-[#FCF9F3] rounded-[2.5rem] overflow-hidden shadow-2xl relative border-[8px] border-white group cursor-pointer ring-1 ring-black/5">
            <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" alt="Pre-wedding" />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                className="w-20 h-20 bg-white/95 rounded-full flex items-center justify-center text-[#7C2D12] shadow-2xl group-hover:scale-110 transition-transform ring-4 ring-[#7C2D12]/10">
                <Play size={28} className="fill-current ml-1" />
              </motion.div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 py-2 px-4 bg-white/90 backdrop-blur rounded-2xl flex items-center justify-between">
               <span className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Watch our story</span>
               <Instagram size={14} className="text-[#7C2D12]" />
            </div>
          </div>
        </Section>

        {/* Events Schedule */}
        <Section className="space-y-12">
          <div className="text-center mb-16 pt-12">
            <div className="flex justify-center mb-4">
               <Sparkles size={24} className="text-amber-400/30" />
            </div>
            <h2 className="text-2xl font-bold tracking-[0.2em] uppercase text-amber-100">Bless us with your presence</h2>
          </div>

          {/* Wedding Card */}
          <div className="bg-[#2D1B16] rounded-[48px] p-12 text-center shadow-2xl border border-white/10 flex flex-col items-center group hover:shadow-amber-900/20 transition-shadow duration-500">
            <div className="w-16 h-16 bg-[#1A0F0B] rounded-3xl flex items-center justify-center text-amber-400 mb-8 ring-1 ring-amber-400/20 group-hover:rotate-12 transition-transform">
               <Calendar size={32} strokeWidth={1.2} />
            </div>
            <h3 className="text-xl font-bold uppercase tracking-widest mb-2 italic text-amber-100">Wedding Ceremony</h3>
            <p className="text-[10px] text-amber-100/40 mb-10 uppercase tracking-[0.3em] font-medium">(Anand Karaj)</p>
            
            <div className="space-y-6 mb-12">
              <div className="flex flex-col items-center">
                <p className="text-2xl font-serif mb-2 text-amber-100">4th April, 2026</p>
                <div className="flex items-center justify-center gap-2 py-1.5 px-4 bg-amber-400/10 rounded-full border border-amber-400/20">
                   <Clock size={14} className="text-amber-400" />
                   <span className="text-[12px] font-bold text-amber-400 uppercase tracking-wider">11:00 AM</span>
                </div>
              </div>
              <p className="text-sm text-amber-100/60 leading-relaxed font-medium">Gurudwara Sahib, <br /> Sector-34, Chandigarh</p>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 px-8 py-4 bg-amber-600 text-white rounded-full text-[11px] font-bold uppercase tracking-[0.2em] shadow-xl shadow-amber-900/40 transition-all">
              Get Directions <MapPin size={16} />
            </motion.button>
          </div>

          {/* Reception Card */}
          <div className="bg-[#2D1B16] rounded-[48px] p-12 text-center shadow-2xl border border-white/10 flex flex-col items-center group hover:shadow-amber-900/20 transition-shadow duration-500">
            <div className="w-16 h-16 bg-[#1A0F0B] rounded-3xl flex items-center justify-center text-amber-400 mb-8 ring-1 ring-amber-400/20 group-hover:-rotate-12 transition-transform">
               <span className="text-2xl font-serif">宴</span>
            </div>
            <h3 className="text-xl font-bold uppercase tracking-widest mb-2 italic text-amber-100">Reception Party</h3>
            <p className="text-[10px] text-amber-100/40 mb-10 uppercase tracking-[0.3em] font-medium">(Celebration Dinner)</p>
            
            <div className="space-y-6 mb-12">
              <div className="flex flex-col items-center">
                <p className="text-2xl font-serif mb-2 text-amber-100">5th April, 2026</p>
                <div className="flex items-center justify-center gap-2 py-1.5 px-4 bg-amber-400/10 rounded-full border border-amber-400/20">
                   <Clock size={14} className="text-amber-400" />
                   <span className="text-[12px] font-bold text-amber-400 uppercase tracking-wider">07:00 PM onwards</span>
                </div>
              </div>
              <p className="text-sm text-amber-100/60 leading-relaxed font-medium">Oatiram Bhavan, <br /> Industrial Area, Chandigarh</p>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 px-8 py-4 border-2 border-amber-400 text-amber-400 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-amber-400 hover:text-[#1A0F0B] transition-all duration-300">
              Get Directions <MapPin size={16} />
            </motion.button>
          </div>
        </Section>

        {/* Map View */}
        <Section className="px-6 py-12">
          <div className="h-[450px] w-full bg-gray-100 rounded-[3rem] shadow-2xl relative overflow-hidden flex items-center justify-center border-8 border-white ring-1 ring-black/5">
            <div className="absolute inset-0 grayscale opacity-40 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80')] bg-center bg-cover" />
            <div className="relative z-10 bg-white/95 backdrop-blur-md p-6 rounded-3xl shadow-2xl flex flex-col items-center gap-4 text-center border border-white max-w-xs">
               <div className="w-14 h-14 bg-[#7C2D12] rounded-2xl text-white flex items-center justify-center shadow-lg shadow-[#7C2D12]/30">
                 <MapPin size={28} />
               </div>
               <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7C2D12] mb-1">Interactive Map</p>
                  <p className="text-[10px] text-gray-400 font-medium font-sans">Pinch or use two fingers to move map to explore venue</p>
               </div>
               <motion.button 
                 whileHover={{ scale: 1.1, color: "#1A0F0B" }}
                 whileTap={{ scale: 0.95 }}
                 className="text-[10px] uppercase tracking-widest font-bold text-[#7C2D12] mt-2 underline">Open in Google Maps</motion.button>
            </div>
          </div>
        </Section>

        {/* Footer */}
        <footer className="py-24 px-6 text-center bg-[#0D0806]">
          <div className="max-w-xs mx-auto mb-16">
            <motion.div 
               animate={{ scale: [1, 1.1, 1] }}
               transition={{ duration: 3, repeat: Infinity }}
               className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center text-white mx-auto mb-10 shadow-xl shadow-amber-900/40"
            >
              <Heart size={24} className="fill-current" />
            </motion.div>
            <div className="text-lg text-amber-100/80 italic font-serif leading-relaxed px-4">
              "We're excited to share that we're getting married! Your presence would mean the world to us."
            </div>
            <div className="mt-8 flex justify-center items-center gap-4 opacity-20">
               <div className="h-px w-8 bg-amber-100" />
               <Smartphone size={16} className="text-amber-100" />
               <div className="h-px w-8 bg-amber-100" />
            </div>
          </div>

          <div className="flex flex-col items-center gap-8">
            <div className="flex gap-8">
               <motion.div whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.9 }}>
                 <Instagram size={22} className="text-gray-300 cursor-pointer hover:text-amber-400 transition-colors" />
               </motion.div>
               <div className="w-px h-6 bg-white/10" />
               <motion.div whileHover={{ scale: 1.2, rotate: -5 }} whileTap={{ scale: 0.9 }}>
                 <Share2 size={22} className="text-gray-300 cursor-pointer hover:text-amber-400 transition-colors" />
               </motion.div>
            </div>
            
            <div className="space-y-4">
               <p className="text-[10px] uppercase tracking-[0.4em] text-gray-400 font-bold opacity-60 italic">Designed with Love by Aamantran</p>
               <motion.button 
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 className="text-[9px] uppercase tracking-[0.3em] text-amber-400 font-black border border-amber-400/20 px-4 py-1.5 rounded-full hover:bg-amber-400 hover:text-black transition-all">Create yours</motion.button>
            </div>
          </div>
        </footer>

      </div>

      {/* Internal Background Pattern */}
      <div className="fixed inset-0 pointer-events-none -z-10 opacity-[0.03]">
        <div className="absolute top-0 left-0 w-80 h-80 border-r border-b border-black rounded-br-full" />
        <div className="absolute bottom-0 right-0 w-80 h-80 border-l border-t border-black rounded-tl-full" />
      </div>
    </div>
  );
}

// Extra icons
function Share2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
    </svg>
  )
}
