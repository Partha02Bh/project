import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Section } from './shared';

const myMemoriesModules = import.meta.glob('../assets/my-memories/*.{png,jpg,jpeg,webp,svg,PNG,JPG,JPEG}', { eager: true, import: 'default' });
const autoMyMemories = Object.entries(myMemoriesModules).map(([path, src], idx) => ({
  id: `auto-my-${idx}`,
  src,
  caption: path.split('/').pop().split('.')[0].replace(/[-_]/g, ' '),
  color: 'from-purple-600 to-pink-600',
  emoji: '📸',
  h: 1
}));

const withMeModules = import.meta.glob('../assets/memories-with-me/*.{png,jpg,jpeg,webp,svg,PNG,JPG,JPEG}', { eager: true, import: 'default' });
const autoWithMe = Object.entries(withMeModules).map(([path, src], idx) => ({
  id: `auto-with-${idx}`,
  src,
  caption: path.split('/').pop().split('.')[0].replace(/[-_]/g, ' '),
  color: 'from-blue-600 to-cyan-500',
  emoji: '📸',
  h: 1
}));

// Demo photos removed

function PhotoCard({ photo, onClick, rotation = 0 }) {
  return (
    <motion.div
      whileHover={{ scale: 1.04, rotate: 0, zIndex: 10 }}
      onClick={() => onClick(photo)}
      className="polaroid cursor-pointer mb-4 break-inside-avoid"
      style={{ transform: `rotate(${rotation}deg)`, transformOrigin: 'center' }}
    >
      {photo.src ? (
        <img src={photo.src} alt={photo.caption} className="w-full h-full object-cover" style={{ minHeight: 150 }} />
      ) : (
        <div
          className={`w-full rounded-sm bg-gradient-to-br ${photo.color} flex items-center justify-center`}
          style={{ height: `${150 * photo.h}px` }}
        >
          <span className="text-5xl filter drop-shadow-lg">{photo.emoji}</span>
        </div>
      )}
      <p className="text-gray-700 text-center text-xs font-medium mt-3 font-body px-1 truncate">{photo.caption}</p>
    </motion.div>
  );
}

function Lightbox({ photo, photos, onClose, onPrev, onNext }) {
  const idx = photos.findIndex((p) => p.id === photo.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="lightbox-overlay"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 40 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-3xl w-full mx-4"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white/60 hover:text-white transition-colors z-10"
        >
          <X size={28} />
        </button>

        {/* Image */}
        <div className="rounded-2xl overflow-hidden" style={{ boxShadow: '0 0 60px rgba(139,92,246,0.4)' }}>
          {photo.src ? (
            <img src={photo.src} alt={photo.caption} className="w-full max-h-[70vh] object-contain bg-black" />
          ) : (
            <div className={`w-full h-80 bg-gradient-to-br ${photo.color} flex items-center justify-center rounded-2xl`}>
              <span className="text-8xl">{photo.emoji}</span>
            </div>
          )}
        </div>

        {/* Caption */}
        <p className="text-white text-center mt-4 font-medium text-lg">{photo.caption}</p>
        <p className="text-white/40 text-center text-sm mt-1">{idx + 1} of {photos.length}</p>

        {/* Prev/Next */}
        <button
          onClick={onPrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 glass p-3 rounded-full text-white hover:scale-110 transition-all"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={onNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 glass p-3 rounded-full text-white hover:scale-110 transition-all"
        >
          <ChevronRight size={20} />
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  const [activeTab, setActiveTab] = useState('myMemories'); // 'myMemories' | 'memoriesWithMe'

  const openLightbox = (photo) => setLightbox(photo);
  const closeLightbox = () => setLightbox(null);
  
  const getActivePhotos = () => activeTab === 'myMemories' ? autoMyMemories : autoWithMe;

  const prevPhoto = () => {
    const photos = getActivePhotos();
    const idx = photos.findIndex((p) => p.id === lightbox.id);
    setLightbox(photos[(idx - 1 + photos.length) % photos.length]);
  };
  const nextPhoto = () => {
    const photos = getActivePhotos();
    const idx = photos.findIndex((p) => p.id === lightbox.id);
    setLightbox(photos[(idx + 1) % photos.length]);
  };



  return (
    <Section id="gallery" className="section-bg-1">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-4 text-sm text-purple-300 border border-purple-400/20">
          <span>📸</span> Photo Memories Gallery
        </div>
        <h2 className="section-title text-gradient mb-4">Captured Moments</h2>
        <p className="text-white/50 max-w-lg mx-auto">
          Every photo tells a story. Hover to reveal, click to explore — your most cherished memories beautifully presented.
        </p>
      </motion.div>

      {/* Section Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <button
          onClick={() => setActiveTab('myMemories')}
          className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
            activeTab === 'myMemories' 
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30' 
              : 'glass text-white/60 hover:text-white'
          }`}
        >
          My Memories
        </button>
        <button
          onClick={() => setActiveTab('memoriesWithMe')}
          className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
            activeTab === 'memoriesWithMe' 
              ? 'bg-pink-600 text-white shadow-lg shadow-pink-500/30' 
              : 'glass text-white/60 hover:text-white'
          }`}
        >
          Memories With Me
        </button>
      </div>

      {/* Tab Content */}
      <div className="masonry-grid max-w-6xl mx-auto">
        {activeTab === 'myMemories' && autoMyMemories.length === 0 && (
          <div className="col-span-full text-center py-10 text-white/40">
            No photos found. Put photos in src/assets/my-memories/ to see them here!
          </div>
        )}
        
        {activeTab === 'myMemories' && autoMyMemories.map((photo, i) => (
          <motion.div
            key={`my-${photo.id}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ delay: (i % 8) * 0.05, duration: 0.4 }}
            className="masonry-item"
          >
            <PhotoCard photo={photo} onClick={() => openLightbox(photo)} rotation={(i % 5) - 2} />
          </motion.div>
        ))}

        {activeTab === 'memoriesWithMe' && autoWithMe.length === 0 && (
          <div className="col-span-full text-center py-10 text-white/40">
            No photos found. Put photos in src/assets/memories-with-me/ to see them here!
          </div>
        )}

        {activeTab === 'memoriesWithMe' && autoWithMe.map((photo, i) => (
          <motion.div
            key={`with-${photo.id}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ delay: (i % 8) * 0.05, duration: 0.4 }}
            className="masonry-item"
          >
            <PhotoCard photo={photo} onClick={() => openLightbox(photo)} rotation={(i % 5) - 2} />
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <Lightbox
            photo={lightbox}
            photos={getActivePhotos()}
            onClose={closeLightbox}
            onPrev={prevPhoto}
            onNext={nextPhoto}
          />
        )}
      </AnimatePresence>
    </Section>
  );
}
