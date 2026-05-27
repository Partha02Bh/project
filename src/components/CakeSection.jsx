import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section, FireworkBurst, useConfetti } from './shared';

const NUM_CANDLES = 5;

function Candle({ lit, onClick, index }) {
  return (
    <motion.div
      className="flex flex-col items-center cursor-pointer"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => onClick(index)}
      style={{ gap: 0 }}
    >
      {/* Flame */}
      <div className="relative" style={{ width: 16, height: lit ? 32 : 0, transition: 'height 0.4s ease' }}>
        <AnimatePresence>
          {lit && (
            <motion.div
              key="flame"
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              exit={{ scaleY: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{ transformOrigin: 'bottom' }}
            >
              {/* Inner glow */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(255,200,50,0.8) 0%, transparent 70%)',
                  filter: 'blur(8px)',
                  transform: 'scale(2)',
                }}
              />
              {/* Main flame */}
              <div className="candle-flame" style={{ width: 12, height: 28, margin: '0 auto' }} />
              {/* Flame tip */}
              <div
                className="absolute"
                style={{
                  top: 2,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 4,
                  height: 10,
                  background: 'white',
                  borderRadius: '50% 50% 20% 20%',
                  opacity: 0.8,
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Candle body */}
      <div
        className="relative rounded-t-sm"
        style={{
          width: 20,
          height: 70,
          background: `linear-gradient(to bottom, ${
            ['#8B5CF6','#EC4899','#F59E0B','#3B82F6','#F43F5E'][index % 5]
          }, ${
            ['#6D28D9','#BE185D','#D97706','#1D4ED8','#BE123C'][index % 5]
          })`,
          boxShadow: lit ? `0 0 15px ${['#8B5CF6','#EC4899','#F59E0B','#3B82F6','#F43F5E'][index % 5]}80` : 'none',
          transition: 'box-shadow 0.4s ease',
        }}
      >
        {/* Wax drips */}
        <div className="absolute -right-1 top-3 w-2 h-4 rounded-full opacity-60"
          style={{ background: ['#8B5CF6','#EC4899','#F59E0B','#3B82F6','#F43F5E'][index % 5] }} />
        {/* Wick */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-gray-800 -translate-y-2 rounded-full" />
      </div>
    </motion.div>
  );
}

function BirthdayCake({ candlesLit, onBlowCandle, allBlown }) {
  return (
    <div className="flex flex-col items-center select-none">
      {/* Candles row */}
      <div className="flex items-end gap-5 mb-0" style={{ height: 80 }}>
        {Array.from({ length: NUM_CANDLES }).map((_, i) => (
          <Candle
            key={i}
            index={i}
            lit={candlesLit[i]}
            onClick={onBlowCandle}
          />
        ))}
      </div>

      {/* Top tier */}
      <div className="relative" style={{ width: 180 }}>
        <div
          className="rounded-t-lg relative overflow-hidden"
          style={{
            height: 55,
            background: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
            boxShadow: '0 0 30px rgba(139,92,246,0.5)',
          }}
        >
          {/* Frosting drips */}
          {[15, 40, 65, 90, 115, 140, 165].map((x, i) => (
            <div
              key={i}
              className="absolute top-0 rounded-b-full bg-white/90"
              style={{ left: x, width: 14, height: 18 + (i % 3) * 5 }}
            />
          ))}
          {/* Stars */}
          {[20, 60, 100, 140].map((x, i) => (
            <div key={i} className="absolute text-yellow-300 text-sm" style={{ left: x, top: 25 }}>⭐</div>
          ))}
        </div>
      </div>

      {/* Middle tier */}
      <div
        className="relative overflow-hidden rounded-sm"
        style={{
          width: 240,
          height: 70,
          background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
          boxShadow: '0 0 20px rgba(236,72,153,0.4)',
        }}
      >
        {/* Frosting */}
        {[10, 32, 54, 76, 98, 120, 142, 164, 186, 208].map((x, i) => (
          <div key={i} className="absolute top-0 rounded-b-full bg-white/90"
            style={{ left: x, width: 16, height: 20 + (i % 4) * 4 }} />
        ))}
        {/* Dots */}
        {[30, 70, 110, 150, 190].map((x, i) => (
          <div key={i} className="absolute bottom-3 w-3 h-3 rounded-full bg-yellow-300"
            style={{ left: x, boxShadow: '0 0 6px rgba(253,224,71,0.8)' }} />
        ))}
      </div>

      {/* Bottom tier */}
      <div
        className="relative overflow-hidden rounded-b-xl"
        style={{
          width: 300,
          height: 90,
          background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
          boxShadow: '0 0 40px rgba(245,158,11,0.4), 0 10px 40px rgba(0,0,0,0.3)',
        }}
      >
        {/* Frosting */}
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className="absolute top-0 rounded-b-full bg-white/90"
            style={{ left: 10 + i * 20, width: 16, height: 22 + (i % 4) * 5 }} />
        ))}
        {/* Bottom text */}
        <div className="absolute bottom-4 left-0 right-0 text-center">
          <span className="font-accent text-white font-bold text-lg" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
            {allBlown ? '🎉 Wish Granted! 🎉' : 'Happy Birthday!'}
          </span>
        </div>
      </div>

      {/* Plate */}
      <div
        className="rounded-full mt-0"
        style={{
          width: 340,
          height: 16,
          background: 'linear-gradient(to right, rgba(255,255,255,0.1), rgba(255,255,255,0.2), rgba(255,255,255,0.1))',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        }}
      />
    </div>
  );
}

export default function CakeSection({ name }) {
  const [candlesLit, setCandlesLit] = useState(Array(NUM_CANDLES).fill(true));
  const [fireworks, setFireworks] = useState([]);
  const [allBlown, setAllBlown] = useState(false);
  const [blowing, setBlowing] = useState(false);
  const triggerConfetti = useConfetti();

  const blowCandle = useCallback((index) => {
    setCandlesLit((prev) => {
      const next = [...prev];
      next[index] = false;

      // Firework at center
      setFireworks((fw) => [
        ...fw,
        {
          id: Date.now(),
          x: window.innerWidth / 2 + (Math.random() - 0.5) * 200,
          y: window.innerHeight / 2 + (Math.random() - 0.5) * 200,
        },
      ]);

      if (next.every((c) => !c)) {
        setAllBlown(true);
        triggerConfetti();
        // More fireworks
        setTimeout(() => triggerConfetti(), 500);
        setTimeout(() => triggerConfetti(), 1000);
      }

      return next;
    });
  }, [triggerConfetti]);

  const blowAll = () => {
    if (blowing) return;
    setBlowing(true);
    let delay = 0;
    Array.from({ length: NUM_CANDLES }).forEach((_, i) => {
      setTimeout(() => {
        blowCandle(i);
      }, delay);
      delay += 200;
    });
    setTimeout(() => setBlowing(false), delay + 200);
  };

  const relightAll = () => {
    setCandlesLit(Array(NUM_CANDLES).fill(true));
    setAllBlown(false);
    setFireworks([]);
  };

  const removeFirework = (id) => {
    setFireworks((fw) => fw.filter((f) => f.id !== id));
  };

  return (
    <Section id="cake" className="section-bg-2">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-4 text-sm text-amber-300 border border-amber-400/20">
          <span>🎂</span> Cake Celebration
        </div>
        <h2 className="section-title text-gradient mb-4">Make a Wish!</h2>
        <p className="text-white/50 max-w-md mx-auto">
          Click each candle to blow it out — or press "Blow All" and make your biggest birthday wish! 🌬️
        </p>
      </motion.div>

      {/* Cake */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.8 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, type: 'spring', stiffness: 80 }}
        className="flex justify-center mb-10"
      >
        <BirthdayCake
          candlesLit={candlesLit}
          onBlowCandle={blowCandle}
          allBlown={allBlown}
        />
      </motion.div>

      {/* Status */}
      <motion.div className="text-center mb-6">
        <AnimatePresence mode="wait">
          {allBlown ? (
            <motion.div
              key="all-blown"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="inline-flex flex-col items-center"
            >
              <p className="text-3xl font-display font-bold text-white mb-2">
                🎉 Your wish is coming true, {name}! 🎉
              </p>
              <p className="text-white/60">The magic is real. Happy Birthday! ✨</p>
            </motion.div>
          ) : (
            <motion.p key="status" className="text-white/60">
              {candlesLit.filter(Boolean).length} of {NUM_CANDLES} candles still burning
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        {!allBlown && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={blowAll}
            disabled={blowing}
            className="btn-primary text-lg px-10 py-4"
          >
            🌬️ Blow All Candles!
          </motion.button>
        )}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={relightAll}
          className="glass border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:border-purple-400 transition-all"
        >
          🕯️ Relight Candles
        </motion.button>
      </div>

      {/* Hint */}
      {!allBlown && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-white/30 text-sm mt-6"
        >
          💡 Tip: Click individual candles to blow them out one by one
        </motion.p>
      )}

      {/* Fireworks */}
      {fireworks.map((fw) => (
        <FireworkBurst
          key={fw.id}
          x={fw.x}
          y={fw.y}
          onDone={() => removeFirework(fw.id)}
        />
      ))}
    </Section>
  );
}
