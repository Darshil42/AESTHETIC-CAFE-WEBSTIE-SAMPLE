"use client"

export function ContactSection() {
  return (
    <section id="location" className="py-32 px-6 md:px-12 bg-secondary/20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          <h2 className="text-xs uppercase tracking-[0.5em] mb-12 opacity-60">Contact Us</h2>
          <h3 className="text-5xl md:text-8xl font-serif mb-16 leading-[0.85]">
            Let's <span className="italic">connect.</span>
          </h3>

          <form className="space-y-12 max-w-2xl">
            <div className="group border-b border-foreground/10 focus-within:border-foreground transition-colors py-4">
              <label className="block text-[10px] uppercase tracking-widest opacity-40 mb-2">Your Name</label>
              <input
                type="text"
                placeholder="Type here..."
                className="w-full bg-transparent border-none outline-none text-2xl font-serif placeholder:opacity-20"
              />
            </div>
            <div className="group border-b border-foreground/10 focus-within:border-foreground transition-colors py-4">
              <label className="block text-[10px] uppercase tracking-widest opacity-40 mb-2">Inquiry Type</label>
              <select className="w-full bg-transparent border-none outline-none text-2xl font-serif appearance-none cursor-pointer">
                <option>General Inquiry</option>
                <option>Wholesale</option>
                <option>Events</option>
                <option>Press</option>
              </select>
            </div>
            <button className="group flex items-center gap-6 py-6 border-b border-foreground uppercase tracking-widest text-sm hover:gap-10 transition-all">
              Send Message
              <span className="w-8 h-[1px] bg-foreground group-hover:w-12 transition-all" />
            </button>
          </form>
        </div>

        <div className="space-y-16 mt-24 md:mt-0 border-l border-foreground/5 pl-12 hidden md:block">
          <div>
            <h4 className="text-[10px] uppercase tracking-widest opacity-40 mb-6">Location</h4>
            <p className="text-xl font-serif leading-relaxed">
              Vesterbrogade 14, <br />
              1620 København V, <br />
              Denmark
            </p>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-widest opacity-40 mb-6">Hours</h4>
            <ul className="text-sm uppercase tracking-wider space-y-2 opacity-60">
              <li>Mon — Fri: 08:00 – 18:00</li>
              <li>Sat — Sun: 09:00 – 17:00</li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-widest opacity-40 mb-6">Social</h4>
            <div className="flex flex-col gap-2 text-sm uppercase tracking-widest">
              <a
                href="#"
                className="hover:opacity-40 transition-opacity underline underline-offset-4 decoration-foreground/20"
              >
                Instagram
              </a>
              <a
                href="#"
                className="hover:opacity-40 transition-opacity underline underline-offset-4 decoration-foreground/20"
              >
                Pinterest
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
