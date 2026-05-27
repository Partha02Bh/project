import React, { useEffect, useState, useCallback } from 'react';

// ── Particle Background ─────────────────────────────────────────────────────
export function ParticleBackground() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const colors = ['#8B5CF6', '#EC4899', '#F59E0B', '#3B82F6', '#10B981', '#F43F5E', '#6366F1'];
    const newParticles = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: Math.random() * 15 + 8,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.5 + 0.2,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            animation: `particle ${p.duration}s ${p.delay}s linear infinite`,
          }}
        />
      ))}
    </div>
  );
}

// ── Sparkle ─────────────────────────────────────────────────────────────────
export function Sparkle({ style, size = 16, color = '#F59E0B' }) {
  return (
    <div className="absolute pointer-events-none" style={style}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ animation: 'sparkle 1.5s ease-in-out infinite' }}>
        <path d="M12 0 L13.5 9 L22 10.5 L13.5 12 L12 21 L10.5 12 L2 10.5 L10.5 9 Z" />
      </svg>
    </div>
  );
}

// ── Floating Balloon ─────────────────────────────────────────────────────────
export function FloatingBalloon({ color, x, delay, size = 60 }) {
  return (
    <div
      className="fixed pointer-events-none z-10"
      style={{
        left: `${x}%`,
        bottom: '-100px',
        animation: `balloonRise ${10 + delay}s ${delay}s ease-in-out infinite`,
      }}
    >
      <div style={{ width: size, height: size * 1.2 }}>
        <svg viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="50" rx="42" ry="50" fill={color} opacity="0.85" />
          <ellipse cx="35" cy="30" rx="12" ry="18" fill="rgba(255,255,255,0.3)" />
          <path d="M50 100 Q48 110 52 120 Q50 125 48 120 Q52 110 50 100" fill="rgba(255,255,255,0.4)" strokeWidth="1" />
          <path d="M50 100 Q45 115 42 125" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" />
        </svg>
      </div>
    </div>
  );
}

// ── Fireworks ────────────────────────────────────────────────────────────────
export function FireworkBurst({ x, y, onDone }) {
  const colors = ['#8B5CF6', '#EC4899', '#F59E0B', '#3B82F6', '#F43F5E', '#10B981', '#FCD34D', '#fff'];
  const particles = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * 360;
    const distance = 60 + Math.random() * 80;
    const rad = (angle * Math.PI) / 180;
    return {
      id: i,
      dx: Math.cos(rad) * distance,
      dy: Math.sin(rad) * distance,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 6 + 3,
    };
  });

  useEffect(() => {
    const t = setTimeout(onDone, 1200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="fixed pointer-events-none z-50" style={{ left: x, top: y }}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
            animation: 'firework 1.2s ease-out forwards',
            transform: `translate(${p.dx}px, ${p.dy}px)`,
          }}
        />
      ))}
      {/* Center flash */}
      <div
        className="absolute rounded-full"
        style={{
          width: 20,
          height: 20,
          background: 'white',
          transform: 'translate(-10px, -10px)',
          boxShadow: '0 0 30px white, 0 0 60px rgba(255,255,255,0.5)',
          animation: 'firework 0.6s ease-out forwards',
        }}
      />
    </div>
  );
}

// ── Confetti Engine ─────────────────────────────────────────────────────────
export function useConfetti() {
  const trigger = useCallback(() => {
    import('canvas-confetti').then(({ default: confetti }) => {
      // Multi-burst
      const count = 200;
      const defaults = { origin: { y: 0.7 } };
      function fire(particleRatio, opts) {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio),
          colors: ['#8B5CF6', '#EC4899', '#F59E0B', '#3B82F6', '#F43F5E', '#FCD34D', '#fff'],
        });
      }
      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.2, { spread: 60 });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
      fire(0.1, { spread: 120, startVelocity: 45 });

      // Side cannons
      setTimeout(() => {
        confetti({ particleCount: 80, angle: 60, spread: 55, origin: { x: 0, y: 0.8 } });
        confetti({ particleCount: 80, angle: 120, spread: 55, origin: { x: 1, y: 0.8 } });
      }, 300);
    });
  }, []);
  return trigger;
}

// ── Section Wrapper with reveal ──────────────────────────────────────────────
export function Section({ children, className = '', id }) {
  return (
    <section id={id} className={`relative py-20 px-4 md:px-8 ${className}`}>
      {children}
    </section>
  );
}

// ── Animated Counter ─────────────────────────────────────────────────────────
export function AnimatedCounter({ target, duration = 2000 }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return <span>{count}</span>;
}

// ── Glow Ring ─────────────────────────────────────────────────────────────────
export function GlowRing({ size = 300, color = '#8B5CF6', opacity = 0.15 }) {
  return (
    <div
      className="absolute pointer-events-none rounded-full"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color}${Math.floor(opacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
        filter: 'blur(40px)',
      }}
    />
  );
}

// ── Typing Effect ─────────────────────────────────────────────────────────────
export function TypingText({ texts, speed = 80, pause = 2000 }) {
  const [display, setDisplay] = useState('');
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIdx];
    if (!deleting && charIdx < current.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), speed);
      return () => clearTimeout(t);
    }
    if (!deleting && charIdx === current.length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && charIdx > 0) {
      const t = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
      return () => clearTimeout(t);
    }
    if (deleting && charIdx === 0) {
      setDeleting(false);
      setTextIdx((i) => (i + 1) % texts.length);
    }
  }, [charIdx, deleting, textIdx, texts, speed, pause]);

  useEffect(() => {
    setDisplay(texts[textIdx].slice(0, charIdx));
  }, [charIdx, textIdx, texts]);

  return (
    <span>
      {display}
      <span className="inline-block w-0.5 h-6 bg-current ml-1 animate-pulse" />
    </span>
  );
}
