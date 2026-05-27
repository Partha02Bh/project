import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Gift, X, RefreshCw } from 'lucide-react';
import { CONFIG } from '../config';
import { useConfetti } from './shared';

const QUOTES = CONFIG.quotes;

// ── AI Quote Section ──────────────────────────────────────────────────────────
export function AIQuoteSection({ name }) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [animating, setAnimating] = useState(false);

  const nextQuote = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setQuoteIdx((i) => (i + 1) % QUOTES.length);
      setAnimating(false);
    }, 300);
  };

  return (
    <section className="py-16 px-4 relative">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-32"
          style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.15), transparent)', filter: 'blur(40px)' }} />
      </div>

      <div className="max-w-3xl mx-auto text-center">

        <div className="glass-strong rounded-3xl p-10 relative overflow-hidden"
          style={{ boxShadow: '0 0 60px rgba(139,92,246,0.15)' }}>
          {/* Corner sparkles */}
          <div className="absolute top-4 left-4 text-yellow-400 text-xl opacity-60 animate-sparkle">✦</div>
          <div className="absolute top-4 right-4 text-pink-400 text-xl opacity-60" style={{ animation: 'sparkle 2s 0.5s ease-in-out infinite' }}>✦</div>
          <div className="absolute bottom-4 left-4 text-blue-400 text-xl opacity-60" style={{ animation: 'sparkle 2s 1s ease-in-out infinite' }}>✦</div>
          <div className="absolute bottom-4 right-4 text-purple-400 text-xl opacity-60" style={{ animation: 'sparkle 2s 1.5s ease-in-out infinite' }}>✦</div>

          {/* Quote */}
          <AnimatePresence mode="wait">
            <motion.div
              key={quoteIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="text-4xl mb-4">💭</div>
              <blockquote className="font-display text-xl md:text-2xl text-white font-medium leading-relaxed mb-6 italic">
                "{QUOTES[quoteIdx]}"
              </blockquote>
              <p className="text-white/40 text-sm">— Crafted with AI & love for {name} 💜</p>
            </motion.div>
          </AnimatePresence>

          <motion.button
            whileHover={{ scale: 1.05, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextQuote}
            transition={{ type: 'spring', stiffness: 200 }}
            className="mt-6 flex items-center gap-2 glass px-5 py-2.5 rounded-full text-white/70 hover:text-white text-sm font-medium mx-auto transition-colors"
          >
            <RefreshCw size={14} /> New Quote
          </motion.button>
        </div>
      </div>
    </section>
  );
}

// ── Gift Box Component ────────────────────────────────────────────────────────
function GiftBoxInner({ name }) {
  const [opened, setOpened] = useState(false);
  const triggerConfetti = useConfetti();
  const [surprise, setSurprise] = useState(null);

  const SURPRISES = [
    { emoji: '💌', text: 'A love letter from the universe', sub: 'You are exactly where you need to be.' },
    { emoji: '🌟', text: 'A star named after you', sub: 'Somewhere in the cosmos, it shines brightly.' },
    { emoji: '🎊', text: '365 more reasons to smile', sub: 'One for every day of your amazing year ahead.' },
    { emoji: '🦋', text: 'A wish granted instantly', sub: 'Close your eyes and believe. It\'s already yours.' },
    { emoji: '✨', text: 'Pure birthday magic', sub: 'Today, everything you touch turns to gold.' },
  ];

  const open = () => {
    if (opened) return;
    setOpened(true);
    setSurprise(SURPRISES[Math.floor(Math.random() * SURPRISES.length)]);
    triggerConfetti();
  };

  return (
    <div className="text-center">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="box"
            exit={{ scale: 0, rotate: 20 }}
            className="inline-block"
          >
            <motion.div
              onClick={open}
              whileHover={{ y: -10, scale: 1.05 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="cursor-pointer text-center"
            >
              {/* Bow */}
              <div className="relative flex justify-center mb-0">
                <div className="text-5xl" style={{ lineHeight: 1 }}>🎀</div>
              </div>
              {/* Box */}
              <div className="w-40 h-36 mx-auto rounded-xl relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
                  boxShadow: '0 0 40px rgba(139,92,246,0.5), 0 0 80px rgba(139,92,246,0.2)',
                }}>
                {/* Ribbon vertical */}
                <div className="absolute top-0 bottom-0 left-1/2 w-5 -translate-x-1/2"
                  style={{ background: 'linear-gradient(to bottom, #EC4899, #BE185D)' }} />
                {/* Shine */}
                <div className="absolute top-0 left-0 w-1/3 h-full opacity-20"
                  style={{ background: 'linear-gradient(135deg, white, transparent)' }} />
                <div className="absolute inset-0 flex items-end justify-center pb-3">
                  <span className="text-white/60 text-xs font-medium">Click to open! 🎁</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="surprise"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 12 }}
            className="glass-strong rounded-2xl p-10 max-w-sm mx-auto"
            style={{ boxShadow: '0 0 60px rgba(139,92,246,0.3)' }}
          >
            <motion.div
              animate={{ rotate: [0, -10, 10, -5, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6 }}
              className="text-6xl mb-4"
            >
              {surprise?.emoji}
            </motion.div>
            <h3 className="text-white font-display font-bold text-2xl mb-2">{surprise?.text}</h3>
            <p className="text-white/60 text-sm">{surprise?.sub}</p>
            <button onClick={() => { setOpened(false); setSurprise(null); }}
              className="mt-6 text-white/40 hover:text-white text-sm transition-colors">
              Open another gift →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function GiftBoxSection({ name }) {
  return (
    <section className="py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-4 text-sm text-amber-300 border border-amber-400/20">
          <Gift size={14} /> Surprise Gift Box
        </div>
        <h2 className="section-title text-gradient mb-4">A Special Surprise</h2>
        <p className="text-white/50 max-w-md mx-auto">
          There's something waiting just for you, {name}. Go ahead — open it! 🎁
        </p>
      </motion.div>
      <GiftBoxInner name={name} />
    </section>
  );
}

// ── Surprise Birthday Modal ───────────────────────────────────────────────────
export function SurpriseModal({ name, onClose }) {
  const triggerConfetti = useConfetti();

  useEffect(() => {
    const t = setTimeout(() => triggerConfetti(), 200);
    return () => clearTimeout(t);
  }, [triggerConfetti]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[999] flex items-center justify-center px-4"
      style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)' }}
    >
      <motion.div
        initial={{ scale: 0.5, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        exit={{ scale: 0.5, rotate: 10 }}
        transition={{ type: 'spring', stiffness: 150, damping: 12 }}
        className="glass-strong rounded-3xl p-10 max-w-lg w-full text-center relative overflow-hidden"
        style={{ boxShadow: '0 0 100px rgba(139,92,246,0.4), 0 0 200px rgba(236,72,153,0.2)' }}
      >
        {/* Close */}
        <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white">
          <X size={20} />
        </button>

        {/* Sparkles */}
        {['top-3 left-8', 'top-3 right-16', 'bottom-8 left-12', 'bottom-4 right-8'].map((pos, i) => (
          <div key={i} className={`absolute text-yellow-400 text-xl ${pos}`}
            style={{ animation: `sparkle 1.5s ${i * 0.4}s ease-in-out infinite` }}>✦</div>
        ))}

        {/* Content */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, -5, 5, 0] }}
          transition={{ duration: 0.8, repeat: 3 }}
          className="text-7xl mb-6"
        >
          🎂
        </motion.div>

        <h2 className="font-display text-4xl md:text-5xl font-bold text-gradient mb-4">
          Happy Birthday,<br />{name}!
        </h2>

        <p className="text-white/70 text-lg mb-2">
          Today is YOUR day — celebrate every single second of it!
        </p>
        <p className="text-white/40 text-sm mb-8">
          The world is brighter because you're in it 🌟
        </p>

        {/* Animated party elements */}
        <div className="flex justify-center gap-3 text-3xl mb-8">
          {['🎉', '✨', '🎊', '💫', '🥳'].map((e, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -10, 0], rotate: [-10, 10, -10] }}
              transition={{ duration: 1.5, delay: i * 0.15, repeat: Infinity }}
            >
              {e}
            </motion.span>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => { triggerConfetti(); onClose(); }}
          className="btn-primary text-lg px-10 py-4"
        >
          🎊 Let's Celebrate!
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
