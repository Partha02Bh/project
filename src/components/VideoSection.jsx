import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Volume2, Maximize } from 'lucide-react';
import { Section } from './shared';

const VIDEOS = [
  {
    id: 1,
    title: 'Birthday Highlights 2024',
    uploader: 'Mom & Dad',
    duration: '3:42',
    emoji: '🎂',
    color: 'from-purple-600 via-violet-700 to-indigo-800',
    accent: '#8B5CF6',
    views: '1.2K',
    heart: '❤️',
  },
  {
    id: 2,
    title: 'Surprise Party Reel',
    uploader: 'Best Friends Crew',
    duration: '5:15',
    emoji: '🎉',
    color: 'from-pink-600 via-rose-700 to-red-800',
    accent: '#EC4899',
    views: '3.8K',
    heart: '💖',
  },
  {
    id: 3,
    title: 'Memories of the Year',
    uploader: 'The Squad',
    duration: '7:03',
    emoji: '🌟',
    color: 'from-amber-500 via-orange-600 to-yellow-700',
    accent: '#F59E0B',
    views: '892',
    heart: '🌟',
  },
  {
    id: 4,
    title: 'Birthday Wishes Compilation',
    uploader: 'Everyone You Love',
    duration: '12:30',
    emoji: '💌',
    color: 'from-blue-600 via-cyan-700 to-teal-800',
    accent: '#3B82F6',
    views: '2.4K',
    heart: '💙',
  },
  {
    id: 5,
    title: 'Throwback Memories',
    uploader: 'Family Album',
    duration: '9:17',
    emoji: '📽️',
    color: 'from-emerald-600 via-green-700 to-teal-800',
    accent: '#10B981',
    views: '1.6K',
    heart: '💚',
  },
  {
    id: 6,
    title: 'Dance Floor Moments',
    uploader: 'Party Fam',
    duration: '4:22',
    emoji: '💃',
    color: 'from-fuchsia-600 via-pink-700 to-rose-800',
    accent: '#D946EF',
    views: '5.1K',
    heart: '🩷',
  },
];

function VideoCard({ video, index }) {
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.1, duration: 0.7 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative glass rounded-2xl overflow-hidden cursor-pointer"
      style={{
        boxShadow: hovered
          ? `0 0 40px ${video.accent}50, 0 0 80px ${video.accent}20, 0 20px 60px rgba(0,0,0,0.4)`
          : '0 4px 20px rgba(0,0,0,0.3)',
        transition: 'box-shadow 0.4s ease',
      }}
    >
      {/* Thumbnail */}
      <div className={`relative w-full h-52 bg-gradient-to-br ${video.color} overflow-hidden`}>
        {/* Animated gradient overlay */}
        <motion.div
          animate={{ opacity: hovered ? 0.6 : 0.3 }}
          className="absolute inset-0 bg-black/40"
        />

        {/* Emoji */}
        <motion.div
          animate={{ scale: hovered ? 0.9 : 1 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="text-7xl filter drop-shadow-2xl">{video.emoji}</span>
        </motion.div>

        {/* Duration badge */}
        <div className="absolute bottom-3 right-3 glass px-2 py-1 rounded-lg text-white text-xs font-mono font-bold">
          {video.duration}
        </div>

        {/* Views */}
        <div className="absolute top-3 left-3 flex items-center gap-1 glass px-2 py-1 rounded-lg text-white/80 text-xs">
          <span>{video.heart}</span>
          <span>{video.views} views</span>
        </div>

        {/* Play button */}
        <motion.div
          animate={{ scale: hovered ? 1 : 0.8, opacity: hovered ? 1 : 0.6 }}
          transition={{ type: 'spring', stiffness: 300 }}
          onClick={() => setPlaying(!playing)}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{
              background: playing ? video.accent : 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(10px)',
              boxShadow: playing ? `0 0 30px ${video.accent}80` : 'none',
              border: `2px solid ${playing ? video.accent : 'rgba(255,255,255,0.3)'}`,
              transition: 'all 0.3s ease',
            }}
          >
            {playing ? (
              <div className="flex gap-1">
                <div className="w-1.5 h-5 bg-white rounded-full" />
                <div className="w-1.5 h-5 bg-white rounded-full" />
              </div>
            ) : (
              <Play size={24} className="text-white ml-1" fill="white" />
            )}
          </div>
        </motion.div>

        {/* Glow line at bottom */}
        <motion.div
          animate={{ scaleX: hovered ? 1 : 0 }}
          className="absolute bottom-0 left-0 right-0 h-0.5"
          style={{ background: `linear-gradient(90deg, transparent, ${video.accent}, transparent)`, transformOrigin: 'left' }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="text-white font-semibold text-base mb-1 group-hover:text-purple-300 transition-colors">
          {video.title}
        </h3>
        <p className="text-white/50 text-sm mb-3">{video.uploader}</p>

        {/* Action row */}
        <div className="flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setPlaying(!playing)}
            className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full transition-all duration-300"
            style={{
              background: playing ? video.accent : 'rgba(255,255,255,0.08)',
              color: 'white',
              boxShadow: playing ? `0 0 20px ${video.accent}50` : 'none',
            }}
          >
            {playing ? (
              <>⏸ Playing</>
            ) : (
              <><Play size={14} fill="currentColor" /> Watch</>
            )}
          </motion.button>

          <div className="flex items-center gap-2 text-white/30">
            <Volume2 size={16} />
            <Maximize size={16} />
          </div>
        </div>

        {/* Animated waveform when playing */}
        {playing && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-end gap-0.5 mt-3 h-6"
          >
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="flex-1 rounded-full"
                style={{
                  background: video.accent,
                  height: `${Math.random() * 100}%`,
                  minHeight: '20%',
                  animation: `waveform ${0.8 + (i % 5) * 0.1}s ease-in-out infinite`,
                  animationDelay: `${i * 0.05}s`,
                }}
              />
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export default function VideoSection() {
  return (
    <Section id="videos" className="section-bg-2">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-4 text-sm text-pink-300 border border-pink-400/20">
          <span>🎬</span> Video Memories
        </div>
        <h2 className="section-title text-gradient mb-4">Watch & Relive</h2>
        <p className="text-white/50 max-w-lg mx-auto">
          Cinematic memories captured in motion. Press play and let the emotions wash over you.
        </p>
      </motion.div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {VIDEOS.map((video, i) => (
          <VideoCard key={video.id} video={video} index={i} />
        ))}
      </div>

      {/* Upload CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <div className="glass inline-flex flex-col sm:flex-row items-center gap-4 px-8 py-5 rounded-2xl border border-white/10">
          <div className="text-4xl">🎥</div>
          <div className="text-left">
            <p className="text-white font-semibold">Have a birthday video to share?</p>
            <p className="text-white/40 text-sm">Upload it and make this celebration complete!</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-sm px-6 py-2.5 whitespace-nowrap"
          >
            + Add Video
          </motion.button>
        </div>
      </motion.div>
    </Section>
  );
}
