"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-3 gap-0 h-full w-full pointer-events-none opacity-40">
        <div className="relative h-full border-r border-border/20">
          <Image
            src="/aesthetic-minimalist-cafe-interior.jpg"
            alt="Interior"
            fill
            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </div>
        <div className="relative h-full border-r border-border/20 hidden md:block">
          <Image
            src="/artisanal-latte-art-close-up.jpg"
            alt="Coffee"
            fill
            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </div>
        <div className="relative h-full hidden md:block">
          <Image
            src="/aesthetic-minimalist-pastry.jpg"
            alt="Pastry"
            fill
            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </div>
      </div>

      <div className="relative z-10 text-center max-w-4xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="uppercase tracking-[0.5em] text-xs mb-8"
        >
          Curated • Artisanal • Intentional
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="text-7xl md:text-9xl font-serif leading-[0.9] text-balance mb-12"
        >
          Slow living,
          <br />
          <span className="italic">sip by sip.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col md:flex-row items-center justify-center gap-8"
        >
          <button className="px-12 py-4 bg-primary text-primary-foreground uppercase text-xs tracking-[0.2em] hover:bg-foreground hover:text-background transition-all duration-500 hover:px-14">
            View Menu
          </button>
          <button className="px-12 py-4 border border-foreground/20 uppercase text-xs tracking-[0.2em] hover:bg-foreground hover:text-background transition-all duration-500">
            Our Story
          </button>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 uppercase text-[10px] tracking-[0.3em] opacity-40"
      >
        Scroll to discover
      </motion.div>
    </section>
  )
}
