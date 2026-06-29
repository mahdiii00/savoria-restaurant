'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-cream">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold uppercase tracking-[0.2em] text-sm mb-4 font-lato">
            Our Story
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl text-burgundy mb-8 leading-tight">
            Where the Sun Meets the Sea
          </h2>
          <div className="space-y-5 text-burgundy/80 leading-relaxed font-light">
            <p>
              Savoria was born from a love of the Mediterranean — its sun-drenched coasts,
              bustling markets, and generations-old recipes passed down through families.
            </p>
            <p>
              Every dish we serve starts with the finest seasonal ingredients, sourced from
              local producers who share our passion for quality. Our chefs bring decades of
              experience and a deep respect for tradition to every plate.
            </p>
            <p>
              We believe dining is more than food — it is a gathering, a celebration, a memory
              waiting to be made. Welcome to the table.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative w-full aspect-[4/5] rounded-sm overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-burgundy/10 to-cream" />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy/5 to-transparent" />

            <div className="absolute top-8 right-8 w-32 h-32 rounded-full bg-gold/10 blur-3xl" />
            <div className="absolute bottom-8 left-8 w-40 h-40 rounded-full bg-burgundy/10 blur-3xl" />

            <div className="absolute inset-8 border border-gold/20" />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="font-playfair text-7xl md:text-8xl text-burgundy/10 font-bold">S</p>
                <p className="font-playfair text-xl text-burgundy/30 mt-2 italic">since 2024</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
