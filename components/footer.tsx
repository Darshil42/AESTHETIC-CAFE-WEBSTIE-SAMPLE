export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-32 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-32">
          <h1 className="text-[15vw] font-serif leading-none tracking-tighter opacity-10 pointer-events-none select-none">
            LUMINA
          </h1>
          <div className="flex flex-col md:flex-row gap-12 text-sm uppercase tracking-[0.3em] mt-12 opacity-60 text-center">
            <a href="#" className="hover:text-accent transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Accessibility
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Careers
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-background/10 pt-12 text-[10px] uppercase tracking-[0.4em] opacity-40 gap-8">
          <p>© 2025 LUMINA ARTISANAL COFFEE. ALL RIGHTS RESERVED.</p>
          <p>CRAFTED WITH INTENTION IN COPENHAGEN</p>
        </div>
      </div>
    </footer>
  )
}
