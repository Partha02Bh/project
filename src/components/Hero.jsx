import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FloatingBalloon, Sparkle, TypingText, useConfetti } from './shared';
import { CONFIG } from '../config';

const BALLOON_COLORS = ['#8B5CF6', '#EC4899', '#F59E0B', '#3B82F6', '#F43F5E', '#10B981', '#6366F1', '#D946EF'];
const BALLOONS = [
  { x: 5, delay: 0, size: 50 },
  { x: 15, delay: 2, size: 65 },
  { x: 25, delay: 4, size: 45 },
  { x: 35, delay: 1, size: 70 },
  { x: 50, delay: 3, size: 55 },
  { x: 65, delay: 0.5, size: 60 },
  { x: 75, delay: 2.5, size: 48 },
  { x: 85, delay: 1.5, size: 72 },
  { x: 95, delay: 3.5, size: 50 },
];

const SPARKLE_POSITIONS = [
  { top: '10%', left: '8%', size: 20, color: '#F59E0B' },
  { top: '20%', right: '12%', size: 16, color: '#EC4899' },
  { top: '35%', left: '5%', size: 24, color: '#8B5CF6' },
  { top: '50%', right: '8%', size: 18, color: '#3B82F6' },
  { top: '65%', left: '12%', size: 14, color: '#F43F5E' },
  { top: '15%', left: '45%', size: 12, color: '#FCD34D' },
  { top: '70%', right: '15%', size: 20, color: '#10B981' },
  { top: '80%', left: '20%', size: 16, color: '#D946EF' },
];

function AgeBadge({ age }) {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -20 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 200, damping: 12 }}
      className="inline-flex items-center gap-2 glass rounded-full px-5 py-2.5 mb-6 border border-white/20"
      style={{ boxShadow: '0 0 30px rgba(245,158,11,0.3)' }}
    >
      <span className="text-2xl">🎂</span>
      <span className="font-display font-bold text-2xl text-gradient-gold">{age}</span>
      <span className="text-white/70 font-medium text-sm">years of pure magic</span>
    </motion.div>
  );
}

export default function Hero({ name, age, onSendWishes }) {
  const triggerConfetti = useConfetti();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="hero" ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden gradient-bg">
      {/* Animated gradient orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.25) 0%, transparent 70%)', filter: 'blur(40px)' }}
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], rotate: [360, 180, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.2) 0%, transparent 70%)', filter: 'blur(40px)' }}
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], x: [0, 50, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)', filter: 'blur(30px)' }}
      />

      {/* Floating balloons */}
      {BALLOONS.map((b, i) => (
        <FloatingBalloon
          key={i}
          color={BALLOON_COLORS[i % BALLOON_COLORS.length]}
          x={b.x}
          delay={b.delay}
          size={b.size}
        />
      ))}

      {/* Sparkles */}
      {SPARKLE_POSITIONS.map((s, i) => (
        <Sparkle
          key={i}
          style={{ ...s, animationDelay: `${i * 0.3}s` }}
          size={s.size}
          color={s.color}
        />
      ))}

      {/* Main content */}
      <motion.div style={{ y, opacity }} className="relative z-20 text-center px-4 max-w-5xl mx-auto">
        {/* Age Badge */}
        <AgeBadge age={age} />

        {/* "Happy Birthday" */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-2"
        >
          <h1 className="font-accent text-6xl md:text-8xl lg:text-9xl font-bold leading-none neon-text"
            style={{ color: '#8B5CF6' }}>
            Happy Birthday
          </h1>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, type: 'spring' }}
          className="mb-6"
        >
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-gradient">
            {name}!
          </h2>
        </motion.div>

        {/* Typing subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-white/70 text-lg md:text-2xl font-light mb-8 h-8"
        >
          <TypingText
            texts={[
              '✨ Celebrating a soul full of light',
              '🌟 Today the world shines for you',
              '💜 A day as magical as you are',
              '🎊 This moment was made for you',
            ]}
            speed={60}
            pause={2500}
          />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              triggerConfetti();
              document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary text-base md:text-lg px-10 py-4"
          >
            🎉 View Memories
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={onSendWishes}
            className="glass border border-white/20 text-white px-8 py-4 rounded-full font-semibold text-base hover:border-purple-400 transition-all duration-300"
            style={{ backdropFilter: 'blur(20px)' }}
          >
            💌 Send Wishes
          </motion.button>
        </motion.div>

        {/* Floating decorative stars */}
        {['✨', '🌟', '💫', '⭐'].map((star, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl pointer-events-none select-none"
            style={{
              top: `${20 + i * 15}%`,
              [i % 2 === 0 ? 'left' : 'right']: `${5 + i * 3}%`,
            }}
            animate={{
              y: [-10, 10, -10],
              rotate: [-10, 10, -10],
              scale: [0.9, 1.1, 0.9],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 0.5,
              ease: 'easeInOut',
            }}
          >
            {star}
          </motion.span>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-xs tracking-widest uppercase font-medium">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border border-white/20 flex items-center justify-center"
        >
          <div className="w-1 h-3 rounded-full bg-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
