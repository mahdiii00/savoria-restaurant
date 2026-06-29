'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A0505] text-cream/80 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-playfair text-3xl text-gold mb-4">Savoria</h3>
            <p className="text-sm font-light leading-relaxed max-w-xs">
              Fresh ingredients. Timeless recipes. Unforgettable evenings since 2024.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-playfair text-lg text-cream mb-4">Contact</h4>
            <ul className="space-y-3 text-sm font-light">
              <li>42 Riviera Boulevard</li>
              <li>Athens, Greece</li>
              <li>+30 210 555 0199</li>
              <li>hello@savoria.gr</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-playfair text-lg text-cream mb-4">Hours</h4>
            <ul className="space-y-3 text-sm font-light">
              <li>Mon \u2013 Thu: 18:00 \u2013 23:00</li>
              <li>Fri \u2013 Sat: 18:00 \u2013 00:00</li>
              <li>Sunday: 12:00 \u2013 22:00</li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-gold/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-light">
            &copy; {currentYear} Savoria. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Instagram', 'Facebook', 'TripAdvisor'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs uppercase tracking-widest text-cream/50 hover:text-gold transition-colors duration-300"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
