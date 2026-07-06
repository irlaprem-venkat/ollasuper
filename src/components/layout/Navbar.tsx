import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Experts", href: "#experts" },
    { name: "Agents", href: "#agents" },
    { name: "How it works", href: "#how-it-works" },
    { name: "Pricing", href: "#pricing" },
    { name: "Changelog", href: "#changelog" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled ? "py-4" : "py-6"
        )}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={cn(
              "flex items-center justify-between rounded-2xl transition-all duration-300",
              scrolled
                ? "bg-card/70 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/20 px-6 py-3"
                : "bg-transparent border border-transparent px-4 py-2"
            )}
          >
            <div className="flex items-center gap-2">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="absolute inset-0 bg-accent-purple/20 rounded-full blur-md" />
                <svg viewBox="0 0 80 80" className="w-8 h-8 relative z-10" fill="none">
                  <circle cx="40" cy="40" r="11" fill="#fff" />
                  <circle cx="40" cy="10" r="5" fill="#ff6b4a" />
                  <circle cx="65.98" cy="25" r="5" fill="#16a34a" />
                  <circle cx="65.98" cy="55" r="5" fill="#06B6D4" />
                  <circle cx="40" cy="70" r="5" fill="#7c3aed" />
                  <circle cx="14.02" cy="55" r="5" fill="#6366F1" />
                  <circle cx="14.02" cy="25" r="5" fill="#facc15" />
                </svg>
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-white">
                OllaSuper
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <div className="flex items-center gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-sm font-medium text-text-muted hover:text-white transition-colors relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all group-hover:w-full" />
                  </a>
                ))}
              </div>
              
              <div className="h-4 w-px bg-white/20" />
              
              <div className="flex items-center gap-4">
                <a
                  href="#signin"
                  className="text-sm font-medium text-text-muted hover:text-white transition-colors"
                >
                  Sign in
                </a>
                <button className="relative group px-5 py-2 rounded-full overflow-hidden bg-white text-primary text-sm font-semibold transition-transform hover:scale-105 active:scale-95">
                  <span className="relative z-10 flex items-center gap-2">
                    Start free
                    <motion.span
                      initial={{ x: 0 }}
                      whileHover={{ x: 3 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      &rarr;
                    </motion.span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan via-accent-indigo to-accent-purple opacity-0 group-hover:opacity-20 transition-opacity" />
                </button>
              </div>
            </nav>

            {/* Mobile Nav Toggle */}
            <button 
              className="md:hidden text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-primary/95 backdrop-blur-xl pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xl font-heading font-semibold text-white/80 hover:text-white"
                >
                  {link.name}
                </a>
              ))}
              <div className="h-px w-full bg-white/10 my-4" />
              <a
                href="#signin"
                className="text-xl font-heading font-semibold text-white/80 hover:text-white"
              >
                Sign in
              </a>
              <button className="w-full py-4 rounded-xl bg-white text-primary text-lg font-bold mt-4">
                Start free &rarr;
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
