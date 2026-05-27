import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Section } from './shared';
import { CONFIG } from '../config';

export default function WishesWall() {
  return (
    <Section id="wishes" className="section-bg-1">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-4 text-sm text-pink-300 border border-pink-400/20">
          <Heart size={14} fill="currentColor" /> Words of Love
        </div>
        <h2 className="section-title text-gradient mb-4">My Message to You</h2>
      </motion.div>

      {/* Paragraph Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto glass-strong rounded-3xl p-8 md:p-14 relative overflow-hidden"
        style={{ boxShadow: '0 0 60px rgba(236,72,153,0.15)' }}
      >
        {/* Glow */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500" />
        
        <div className="text-white/90 text-lg md:text-xl leading-relaxed whitespace-pre-wrap font-body text-center">
          {CONFIG.personalMessage}
        </div>
      </motion.div>
    </Section>
  );
}
