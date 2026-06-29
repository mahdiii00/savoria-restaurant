'use client';

import { motion } from 'framer-motion';

export default function Reservation() {
  return (
    <section id="reservations" className="py-24 px-6 bg-burgundy relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-gold/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-gold/5 blur-3xl" />

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold uppercase tracking-[0.2em] text-sm mb-4 font-lato">
            Join Us
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl text-cream leading-tight">
            Book Your Table Tonight
          </h2>
          <p className="text-cream/60 font-light mt-4 max-w-md mx-auto">
            Reserve your experience. Walk-ins are always welcome, but a reservation ensures
            the best table awaits.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              required
              className="w-full bg-white/10 border border-gold/20 text-cream placeholder:text-cream/40 px-5 py-4 rounded-sm focus:outline-none focus:border-gold/60 transition-colors font-lato text-sm"
            />
            <input
              type="date"
              required
              className="w-full bg-white/10 border border-gold/20 text-cream px-5 py-4 rounded-sm focus:outline-none focus:border-gold/60 transition-colors font-lato text-sm [color-scheme:dark]"
            />
          </div>
          <div className="grid md:grid-cols-2 gap-6 items-end">
            <select
              required
              defaultValue=""
              className="w-full bg-white/10 border border-gold/20 text-cream px-5 py-4 rounded-sm focus:outline-none focus:border-gold/60 transition-colors font-lato text-sm"
            >
              <option value="" disabled className="text-burgundy bg-cream">
                Number of Guests
              </option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n} className="text-burgundy bg-cream">
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gold text-burgundy font-bold uppercase tracking-widest text-sm px-8 py-4 rounded-sm hover:bg-gold/90 transition-colors font-lato"
            >
              Reserve Now
            </motion.button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
