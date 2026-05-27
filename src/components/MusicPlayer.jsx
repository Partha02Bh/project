import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Pause, Volume2, VolumeX, ChevronUp, ChevronDown,
  SkipBack, SkipForward, Music2, X
} from 'lucide-react';

export default function MusicPlayer({ playlist }) {
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(75);
  const [trackIdx, setTrackIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [minimized, setMinimized] = useState(false);

  const track = playlist[trackIdx];

  // Simulate progress
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setTrackIdx((i) => (i + 1) % playlist.length);
          return 0;
        }
        return p + 0.2;
      });
    }, 100);
    return () => clearInterval(t);
  }, [playing, playlist.length]);

  if (minimized) {
    return (
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        onClick={() => setMinimized(false)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
          boxShadow: '0 0 30px rgba(139,92,246,0.5)',
          animation: playing ? 'glowPulse 2s ease-in-out infinite' : 'none',
        }}
      >
        <Music2 size={22} className="text-white" />
      </motion.button>
    );
  }

  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-6 right-6 z-50"
      style={{ width: expanded ? 300 : 280 }}
    >
      <div
        className="glass-strong rounded-2xl overflow-hidden"
        style={{ boxShadow: '0 0 40px rgba(139,92,246,0.25), 0 0 80px rgba(236,72,153,0.1), 0 10px 40px rgba(0,0,0,0.5)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #8B5CF6, #EC4899)' }}>
              <Music2 size={12} className="text-white" />
            </div>
            <span className="text-white/80 text-xs font-semibold tracking-wide uppercase">Birthday Playlist</span>
          </div>
          <div className="flex items-center gap-1">
            <motion.button whileTap={{ scale: 0.85 }} onClick={() => setExpanded(!expanded)}
              className="text-white/40 hover:text-white p-1 transition-colors">
              {expanded ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
            </motion.button>
            <motion.button whileTap={{ scale: 0.85 }} onClick={() => setMinimized(true)}
              className="text-white/40 hover:text-white p-1 transition-colors">
              <X size={14} />
            </motion.button>
          </div>
        </div>

        {/* Vinyl disc + info */}
        <div className="px-4 pb-3 flex items-center gap-4">
          {/* Vinyl */}
          <div className="relative shrink-0" style={{ width: 56, height: 56 }}>
            <motion.div
              animate={{ rotate: playing ? 360 : 0 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              className="w-full h-full rounded-full flex items-center justify-center"
              style={{
                background: 'conic-gradient(from 0deg, #1a1a2e, #2d2b55, #1a1a2e, #2d2b55, #1a1a2e)',
                boxShadow: playing ? '0 0 20px rgba(139,92,246,0.5)' : 'none',
              }}
            >
              <div className="w-5 h-5 rounded-full bg-gray-900 border-2 border-white/20 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white/50" />
              </div>
            </motion.div>
            {/* Groove rings */}
            {[75, 60, 45].map((pct, i) => (
              <div key={i} className="absolute inset-0 rounded-full border border-white/5"
                style={{ margin: `${(100 - pct) / 2}%` }} />
            ))}
          </div>

          {/* Track info */}
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold text-sm truncate">{track.emoji} {track.title}</p>
            <p className="text-white/50 text-xs truncate">{track.artist}</p>
            <p className="text-white/30 text-xs">{track.duration}</p>
          </div>
        </div>

        {/* Waveform (when playing) */}
        {playing && (
          <div className="px-4 flex items-end gap-0.5 h-5 mb-2">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="waveform-bar flex-1" style={{ animationDelay: `${i * 0.05}s` }} />
            ))}
          </div>
        )}

        {/* Progress bar */}
        <div className="px-4 mb-3">
          <div
            className="relative h-1 rounded-full cursor-pointer overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.1)' }}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setProgress(((e.clientX - rect.left) / rect.width) * 100);
            }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #8B5CF6, #EC4899)',
              }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="px-4 pb-4 flex items-center justify-between">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.85 }}
            onClick={() => { setTrackIdx((i) => (i - 1 + playlist.length) % playlist.length); setProgress(0); }}
            className="text-white/60 hover:text-white transition-colors">
            <SkipBack size={18} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setPlaying(!playing)}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white"
            style={{
              background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
              boxShadow: playing ? '0 0 20px rgba(139,92,246,0.6)' : '0 0 10px rgba(139,92,246,0.3)',
            }}
          >
            {playing ? <Pause size={16} fill="white" /> : <Play size={16} fill="white" className="ml-0.5" />}
          </motion.button>

          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.85 }}
            onClick={() => { setTrackIdx((i) => (i + 1) % playlist.length); setProgress(0); }}
            className="text-white/60 hover:text-white transition-colors">
            <SkipForward size={18} />
          </motion.button>

          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.85 }}
            onClick={() => setMuted(!muted)}
            className="text-white/60 hover:text-white transition-colors">
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </motion.button>
        </div>

        {/* Playlist (expanded) */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-white/10 overflow-hidden"
            >
              {playlist.map((t, i) => (
                <motion.button
                  key={i}
                  whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                  onClick={() => { setTrackIdx(i); setProgress(0); setPlaying(true); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                    i === trackIdx ? 'bg-white/8' : ''
                  }`}
                >
                  <span className="text-base">{t.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-medium truncate ${i === trackIdx ? 'text-purple-400' : 'text-white/70'}`}>
                      {t.title}
                    </p>
                    <p className="text-white/30 text-xs truncate">{t.artist}</p>
                  </div>
                  <span className="text-white/30 text-xs">{t.duration}</span>
                  {i === trackIdx && playing && (
                    <div className="flex items-end gap-0.5 h-3">
                      {[0, 1, 2].map((j) => (
                        <div key={j} className="w-0.5 bg-purple-400 rounded-full"
                          style={{ height: '100%', animation: `waveform 0.8s ${j * 0.15}s ease-in-out infinite` }} />
                      ))}
                    </div>
                  )}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
