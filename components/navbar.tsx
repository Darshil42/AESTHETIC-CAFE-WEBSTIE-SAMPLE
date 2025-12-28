"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ShoppingBag, Menu, X } from "lucide-react"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 py-6 flex justify-between items-center ${
        isScrolled ? "bg-background/80 backdrop-blur-md py-4 border-b border-border/40" : "bg-transparent"
      }`}
    >
      <Link href="/" className="text-2xl font-serif tracking-widest uppercase hover:opacity-70 transition-opacity">
        Lumina
      </Link>

      <div className="hidden md:flex gap-12 items-center text-sm uppercase tracking-[0.2em]">
        <Link href="#menu" className="hover:text-accent transition-colors">
          Menu
        </Link>
        <Link href="#about" className="hover:text-accent transition-colors">
          Story
        </Link>
        <Link href="#location" className="hover:text-accent transition-colors">
          Visit
        </Link>
        <button className="flex items-center gap-2 group">
          <ShoppingBag className="w-4 h-4 group-hover:text-accent transition-colors" />
          <span className="group-hover:text-accent transition-colors">(0)</span>
        </button>
      </div>

      <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
        <Menu className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-background z-[60] flex flex-col p-12"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMenuOpen(false)}>
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="flex flex-col gap-8 mt-24 text-4xl font-serif">
              <Link href="#menu" onClick={() => setIsMenuOpen(false)}>
                Menu
              </Link>
              <Link href="#about" onClick={() => setIsMenuOpen(false)}>
                Story
              </Link>
              <Link href="#location" onClick={() => setIsMenuOpen(false)}>
                Visit
              </Link>
              <Link href="#shop" onClick={() => setIsMenuOpen(false)}>
                Shop
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
