import React from 'react';
import { motion } from 'framer-motion';
import { Section } from './shared';

export default function Timeline({ events }) {
  return (
    <Section id="timeline" className="section-bg-1">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-4 text-sm text-amber-300 border border-amber-400/20">
          <span>⏳</span> Memory Timeline
        </div>
        <h2 className="section-title text-gradient mb-4">Your Beautiful Journey</h2>
        <p className="text-white/50 max-w-lg mx-auto">
          Every chapter of your story, woven together into the extraordinary person you are today.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="max-w-4xl mx-auto relative">
        {/* Center line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px timeline-connector -translate-x-1/2" />

        {events.map((event, i) => {
          const isLeft = i % 2 === 0;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex items-center mb-12 md:mb-16 ${
                isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
              } flex-col`}
            >
              {/* Card */}
              <div className={`w-full md:w-5/12 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                <motion.div
                  whileHover={{ scale: 1.03, y: -4 }}
                  className="glass rounded-2xl p-6 relative overflow-hidden group"
                  style={{
                    boxShadow: `0 0 30px ${event.color}20, 0 4px 20px rgba(0,0,0,0.3)`,
                    border: `1px solid ${event.color}30`,
                  }}
                >
                  {/* Color accent bar */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5"
                    style={{ background: `linear-gradient(90deg, transparent, ${event.color}, transparent)` }}
                  />

                  {/* Glow on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: `radial-gradient(circle at 50% 50%, ${event.color}10 0%, transparent 70%)` }}
                  />

                  {/* Icon + Date */}
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                      style={{ background: `${event.color}20`, border: `1px solid ${event.color}40` }}
                    >
                      {event.icon}
                    </div>
                    <span
                      className="text-sm font-bold px-3 py-1 rounded-full"
                      style={{ background: `${event.color}20`, color: event.color }}
                    >
                      {event.date}
                    </span>
                  </div>

                  <h3 className="text-white font-display font-bold text-xl mb-2 group-hover:text-purple-300 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-3">{event.description}</p>
                  
                  {event.photo && (
                    <div className="mt-3 rounded-xl overflow-hidden border border-white/10">
                      <img 
                        src={event.photo} 
                        alt={event.title} 
                        className="w-full h-40 object-cover hover:scale-105 transition-transform duration-500" 
                      />
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Center dot */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10 items-center justify-center">
                <motion.div
                  whileInView={{ scale: [0, 1.3, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * i + 0.3 }}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                  style={{
                    background: event.color,
                    boxShadow: `0 0 20px ${event.color}80, 0 0 40px ${event.color}40`,
                  }}
                >
                  {event.icon}
                </motion.div>
              </div>

              {/* Empty right side spacer */}
              <div className="hidden md:block w-5/12" />
            </motion.div>
          );
        })}

        {/* Final glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 100 }}
          className="flex justify-center mt-4"
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
            style={{
              background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
              boxShadow: '0 0 40px rgba(139,92,246,0.6), 0 0 80px rgba(236,72,153,0.4)',
              animation: 'glowPulse 2s ease-in-out infinite',
            }}
          >
            🎂
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
