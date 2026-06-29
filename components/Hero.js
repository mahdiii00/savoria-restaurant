'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#2D0A0A] via-[#4A0E0E] to-[#1A0505]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.15)_0%,_transparent_70%)]" />
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIj48cGF0aCBkPSJNMjAgMjBtLTIgMGEyIDIgMCAxIDEgNCAwIDIgMiAwIDAgMS00IDB6IiBmaWxsPSIjZmZmIi8+PC9zdmc+')] repeat" />

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gold uppercase tracking-[0.3em] text-sm mb-6 font-lato"
        >
          Est. 2024
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-playfair text-5xl md:text-7xl lg:text-8xl text-cream leading-tight mb-6"
        >
          A Taste of the
          <br />
          <span className="text-gold">Mediterranean</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-cream/80 text-lg md:text-xl font-lato font-light max-w-2xl mx-auto mb-10"
        >
          Fresh ingredients. Timeless recipes. Unforgettable evenings.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <a
            href="#reservations"
            className="inline-block bg-gold text-burgundy font-lato font-bold uppercase tracking-widest text-sm px-10 py-4 rounded-sm hover:bg-gold/90 transition-all duration-300 shadow-xl hover:shadow-gold/25"
          >
            Reserve a Table
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent" />
    </section>
  );
}
