"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import { useRef } from "react"

export function StorySection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100])

  return (
    <section id="about" ref={ref} className="py-32 px-6 md:px-12 bg-foreground text-background overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
        <div className="relative aspect-[4/5] md:order-2">
          <motion.div
            style={{ y: y1 }}
            className="absolute -top-12 -left-12 w-48 h-48 border border-background/20 z-0"
          />
          <div className="relative z-10 w-full h-full overflow-hidden">
            <Image
              src="/minimalist-aesthetic-cafe-hands-pouring-coffee.jpg"
              alt="Artisan"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </div>
          <motion.div style={{ y: y2 }} className="absolute -bottom-12 -right-12 w-64 h-80 bg-accent/20 z-0" />
        </div>

        <div className="md:order-1">
          <h2 className="text-5xl md:text-7xl font-serif mb-12 leading-tight">
            Crafted for the <br />
            <span className="italic text-accent">mindful soul.</span>
          </h2>
          <div className="space-y-8 text-lg opacity-80 leading-relaxed font-light">
            <p>
              At Lumina, we believe that the best moments happen in the quiet spaces between the rush. Our cafe is a
              curated sanctuary designed for pause, connection, and the pursuit of the perfect cup.
            </p>
            <p>
              Every detail—from the weight of our ceramic mugs to the soft acoustics of our gallery space—is
              intentional. We partner with small-scale farmers who share our commitment to environmental stewardship and
              human dignity.
            </p>
          </div>
          <div className="mt-16 flex items-center gap-8">
            <div className="w-12 h-12 rounded-full border border-background/20 flex items-center justify-center text-xs">
              EST
            </div>
            <div className="uppercase tracking-[0.3em] text-xs opacity-60">2024 / Copenhagen</div>
          </div>
        </div>
      </div>
    </section>
  )
}
