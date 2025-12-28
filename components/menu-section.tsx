"use client"

import { motion } from "framer-motion"

const menuItems = [
  {
    category: "Coffee & Classics",
    items: [
      { name: "Espresso", price: "₹160" },
      { name: "Cortado", price: "₹180" },
      { name: "Flat White", price: "₹210" },
      { name: "Caffe Latte", price: "₹240" },
      { name: "Cappuccino", price: "₹240" },
      { name: "Pour Over (V60)", price: "₹280" },
    ],
  },
  {
    category: "Artisanal Indian Eats",
    items: [
      { name: "Paneer Tikka Croissant", price: "₹310" },
      { name: "Masala Maska Bun", price: "₹140" },
      { name: "Vada Pav Sliders", price: "₹260" },
      { name: "Chilli Cheese Toast", price: "₹220" },
      { name: "Classic Bombay Sandwich", price: "₹280" },
    ],
  },
]

export function MenuSection() {
  return (
    <section id="menu" className="py-32 px-6 md:px-12 bg-background border-t border-border">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-6xl md:text-8xl font-serif text-center mb-24 reveal">The Menu</h2>

        <div className="grid md:grid-cols-2 gap-24">
          {menuItems.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xs uppercase tracking-[0.4em] mb-12 border-b border-foreground/10 pb-4">
                {cat.category}
              </h3>
              <div className="space-y-12">
                {cat.items.map((item, j) => (
                  <div key={j} className="group cursor-default">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-xl md:text-2xl font-serif group-hover:italic transition-all">
                        {item.name}
                      </span>
                      <div className="flex-1 border-b border-dotted border-foreground/20 mx-4 mb-2 opacity-40" />
                      <span className="text-lg font-serif opacity-60">{item.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <button className="group flex items-center gap-4 mx-auto text-sm uppercase tracking-widest">
            <span className="w-12 h-[1px] bg-foreground/20 group-hover:w-20 transition-all" />
            Download Full Menu
            <span className="w-12 h-[1px] bg-foreground/20 group-hover:w-20 transition-all" />
          </button>
        </div>
      </div>
    </section>
  )
}
