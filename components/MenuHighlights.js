'use client';

import { motion } from 'framer-motion';

const dishes = [
  {
    name: 'Bruschetta',
    description: 'Toasted sourdough, vine-ripened tomatoes, basil, aged balsamic',
    price: '\u20AC8',
  },
  {
    name: 'Grilled Sea Bass',
    description: 'Mediterranean sea bass, lemon-herb butter, seasonal vegetables',
    price: '\u20AC24',
  },
  {
    name: 'Lamb Tagine',
    description: 'Slow-braised lamb, apricots, saffron, couscous',
    price: '\u20AC22',
  },
  {
    name: 'Truffle Pasta',
    description: 'Fresh tagliatelle, black truffle, parmesan, wild mushrooms',
    price: '\u20AC18',
  },
  {
    name: 'Tiramisu',
    description: 'Espresso-soaked ladyfingers, mascarpone, cocoa dust',
    price: '\u20AC7',
  },
  {
    name: 'Baklava',
    description: 'Layered phyllo, pistachio, honey syrup, rose water',
    price: '\u20AC6',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function MenuHighlights() {
  return (
    <section id="menu" className="py-24 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold uppercase tracking-[0.2em] text-sm mb-4 font-lato">
            From Our Kitchen
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl text-burgundy">
            Menu Highlights
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {dishes.map((dish) => (
            <motion.div
              key={dish.name}
              variants={cardVariants}
              className="group bg-white rounded-sm p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-transparent hover:border-gold/40 cursor-default"
            >
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="font-playfair text-xl text-burgundy group-hover:text-gold transition-colors duration-500">
                  {dish.name}
                </h3>
                <span className="font-playfair text-lg text-gold font-bold">
                  {dish.price}
                </span>
              </div>
              <p className="text-burgundy/70 text-sm font-light leading-relaxed">
                {dish.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
