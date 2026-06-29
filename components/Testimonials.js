'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    quote:
      'An extraordinary evening. The lamb tagine transported me straight to Marrakech. Impeccable service, unforgettable flavors.',
    name: 'Sophia Laurent',
    rating: 5,
  },
  {
    quote:
      'Savoria has become our special-place. The truffle pasta is divine, and the baklava is the best I have had outside of Istanbul.',
    name: 'James Cartwright',
    rating: 5,
  },
  {
    quote:
      'The attention to detail \u2014 from the warm bread to the perfectly grilled sea bass \u2014 is unmatched. A true gem in the city.',
    name: 'Elena Rossi',
    rating: 5,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold uppercase tracking-[0.2em] text-sm mb-4 font-lato">
            Guest Love
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl text-burgundy">
            What Our Guests Say
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={cardVariants}
              className="bg-white/80 backdrop-blur-sm rounded-sm p-8 border border-gold/10 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <p className="font-playfair text-5xl text-gold/20 leading-none mb-4">{'\u201C'}</p>

              <p className="text-burgundy/80 text-sm leading-relaxed mb-6 font-light italic">
                {t.quote}
              </p>

              <div className="flex items-center justify-between">
                <span className="font-lato text-sm text-burgundy font-bold tracking-wide">
                  {t.name}
                </span>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-gold text-sm">{'\u2605'}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
