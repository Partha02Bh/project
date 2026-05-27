import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Share2, Video, Code2, Heart, Sparkles } from 'lucide-react';

const socials = [
  { icon: <Camera size={20} />, href: '#', label: 'Instagram', color: '#E1306C' },
  { icon: <Share2 size={20} />, href: '#', label: 'Twitter', color: '#1DA1F2' },
  { icon: <Video size={20} />, href: '#', label: 'YouTube', color: '#FF0000' },
  { icon: <Code2 size={20} />, href: '#', label: 'GitHub', color: '#8B5CF6' },
];

const navLinks = [
  ['Home', '#hero'],
  ['Gallery', '#gallery'],
  ['Videos', '#videos'],
  ['Timeline', '#timeline'],
  ['Wishes', '#wishes'],
  ['Cake', '#cake'],
];

export default function Footer({ name }) {
  return (
    <footer className="relative py-16 px-4 overflow-hidden" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom, rgba(139,92,246,0.08) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top section */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10 mb-12">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
              <div className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #8B5CF6, #EC4899)' }}>
                <Sparkles size={18} className="text-white" />
              </div>
              <span className="font-display font-bold text-2xl text-white">{name}'s Birthday</span>
            </div>
            <p className="text-white/50 max-w-sm text-sm leading-relaxed">
              A premium digital celebration crafted with love, magic, and a little bit of stardust — just for you. 🌟
            </p>
          </div>

          {/* Nav links */}
          <div className="grid grid-cols-3 gap-x-12 gap-y-2 text-sm">
            {navLinks.map(([label, href]) => (
              <motion.a
                key={href}
                href={href}
                whileHover={{ x: 4, color: '#8B5CF6' }}
                className="text-white/50 hover:text-white transition-all duration-200 cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {label}
              </motion.a>
            ))}
          </div>

          {/* Socials */}
          <div className="flex flex-col items-center md:items-end gap-4">
            <p className="text-white/40 text-sm">Share the love</p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/60 transition-all duration-300"
                  style={{
                    '--glow-color': social.color,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = social.color;
                    e.currentTarget.style.boxShadow = `0 0 20px ${social.color}50`;
                    e.currentTarget.style.borderColor = `${social.color}40`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '';
                    e.currentTarget.style.boxShadow = '';
                    e.currentTarget.style.borderColor = '';
                  }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px mb-8"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.4), rgba(236,72,153,0.4), transparent)' }} />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/30">
          <p>© 2026 {name}'s Birthday Celebration. All the love reserved. 💜</p>
          <p className="flex items-center gap-1.5">
            Made with{' '}
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart size={14} className="text-pink-500" fill="currentColor" />
            </motion.span>
            {' '}for someone very special
          </p>
        </div>

        {/* Closing message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="font-accent text-3xl md:text-4xl"
            style={{
              background: 'linear-gradient(135deg, #8B5CF6, #EC4899, #F59E0B)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
            Here's to another year of magic ✨
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
