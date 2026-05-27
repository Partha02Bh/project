import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';

import { CONFIG } from './config';
import { ParticleBackground } from './components/shared';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Timeline from './components/Timeline';
import WishesWall from './components/WishesWall';
import CakeSection from './components/CakeSection';
import MusicPlayer from './components/MusicPlayer';
import Footer from './components/Footer';
import { AIQuoteSection, GiftBoxSection, SurpriseModal } from './components/ExtraFeatures';

// ── Intro Animation ───────────────────────────────────────────────────────────
function IntroScreen({ name, onDone }) {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center gradient-bg"
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
    >
      {/* Glow orb */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, rgba(236,72,153,0.2) 50%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="text-center relative z-10">
        {/* Cake emoji */}
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          className="text-8xl mb-6"
        >
          🎂
        </motion.div>

        {/* Text */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-accent text-5xl md:text-7xl font-bold mb-3"
          style={{ color: '#8B5CF6', textShadow: '0 0 40px rgba(139,92,246,0.6)' }}
        >
          Happy Birthday
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="font-display text-3xl md:text-5xl font-bold text-gradient"
        >
          {name}! 🎉
        </motion.h2>

        {/* Loading bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 w-64 mx-auto"
        >
          <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #8B5CF6, #EC4899, #F59E0B)' }}
            />
          </div>
          <p className="text-white/40 text-xs mt-2">Preparing your celebration...</p>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [intro, setIntro] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [view, setView] = useState('home');

  useEffect(() => {
    const t = setTimeout(() => {
      setIntro(false);
      // Show surprise modal after intro
      setTimeout(() => setShowModal(true), 800);
    }, 3200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen gradient-bg relative">
      {/* Particle Background */}
      <ParticleBackground />

      {/* Toaster for notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(15,10,30,0.9)',
            color: '#fff',
            border: '1px solid rgba(139,92,246,0.3)',
            backdropFilter: 'blur(20px)',
          },
        }}
      />

      {/* Cinematic Intro */}
      <AnimatePresence>
        {intro && (
          <IntroScreen name={CONFIG.name} onDone={() => setIntro(false)} />
        )}
      </AnimatePresence>

      {/* Surprise Birthday Modal */}
      <AnimatePresence>
        {showModal && (
          <SurpriseModal name={CONFIG.name} onClose={() => setShowModal(false)} />
        )}
      </AnimatePresence>

      {/* Main Content */}
      {!intro && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Navbar name={CONFIG.name} />

          <main>
            {view === 'home' ? (
              <>
                <Hero name={CONFIG.name} age={CONFIG.age} onSendWishes={() => {
                  setView('wishes');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }} />

                {/* Gallery */}
                <Gallery />

                {/* AI Quote */}
                <AIQuoteSection name={CONFIG.name} />



                {/* Gift Box */}
                <GiftBoxSection name={CONFIG.name} />

                {/* Cake */}
                <CakeSection name={CONFIG.name} />
              </>
            ) : (
              <div className="pt-8 pb-20 min-h-screen relative">
                <button 
                  onClick={() => setView('home')} 
                  className="absolute top-10 left-4 md:left-10 z-50 glass px-6 py-2 rounded-full text-white hover:bg-white/10 transition-all flex items-center gap-2"
                >
                  ← Back to Home
                </button>
                <div className="mt-16">
                  <WishesWall wishes={CONFIG.initialWishes} />
                </div>
              </div>
            )}
          </main>

          <Footer name={CONFIG.name} />

          {/* Floating Music Player */}
          <MusicPlayer playlist={CONFIG.playlist} />
        </motion.div>
      )}
    </div>
  );
}
