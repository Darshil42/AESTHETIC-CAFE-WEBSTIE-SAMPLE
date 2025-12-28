"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const products = [
  {
    name: "Monsoon Malabar",
    desc: "Single-origin Indian beans with heavy body and spice notes.",
    price: "₹850",
    img: "/premium-indian-coffee-beans-aesthetic.jpg",
  },
  {
    name: "Dark Roast Espresso",
    desc: "A bold, chocolatey blend perfect for milk-based coffees.",
    price: "₹750",
    img: "/premium-dark-roast-espresso-beans-aesthetic.jpg",
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-32 px-6 md:px-12 bg-secondary/30">
      <div className="flex justify-between items-end mb-16 border-b border-foreground/10 pb-8">
        <div>
          <h2 className="text-4xl md:text-6xl font-serif mb-4">Artisan Blends</h2>
          <p className="max-w-md text-sm opacity-60 leading-relaxed uppercase tracking-wider">
            Sourced from the misty hills of Chikmagalur and the high-altitude estates of Baba Budan.
          </p>
        </div>
        <button className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest hover:gap-4 transition-all">
          Shop All <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
        {products.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="relative aspect-[3/4] overflow-hidden mb-8">
              <Image
                src={p.img || "/placeholder.svg"}
                alt={p.name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-serif mb-2">{p.name}</h3>
                <p className="text-sm opacity-60 italic">{p.desc}</p>
              </div>
              <p className="text-lg font-serif">{p.price}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
