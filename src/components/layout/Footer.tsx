

export function Footer() {
  const footerLinks = [
    {
      title: "Platform",
      links: ["Experts", "Agents", "Workflows", "Integrations", "Pricing"],
    },
    {
      title: "Resources",
      links: ["Blog", "Customer Stories", "Changelog", "Help Center", "API Docs"],
    },
    {
      title: "Company",
      links: ["About Us", "Careers", "Legal", "Contact", "Partners"],
    },
  ];

  return (
    <footer className="relative bg-primary pt-24 pb-12 overflow-hidden border-t border-white/10">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[300px] bg-accent-purple/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <svg viewBox="0 0 80 80" className="w-8 h-8" fill="none">
                <circle cx="40" cy="40" r="11" fill="#fff" />
                <circle cx="40" cy="10" r="5" fill="#ff6b4a" />
                <circle cx="65.98" cy="25" r="5" fill="#16a34a" />
                <circle cx="65.98" cy="55" r="5" fill="#06B6D4" />
                <circle cx="40" cy="70" r="5" fill="#7c3aed" />
                <circle cx="14.02" cy="55" r="5" fill="#6366F1" />
                <circle cx="14.02" cy="25" r="5" fill="#facc15" />
              </svg>
              <span className="font-heading font-bold text-xl tracking-tight text-white">
                OllaSuper
              </span>
            </div>
            <p className="text-text-muted text-sm max-w-sm mb-8 leading-relaxed">
              The AI Workforce Platform. Deploy AI specialists across Sales, Marketing, HR, Operations, Finance, Support, and Engineering from a single workspace.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'GitHub'].map((social) => (
                <a key={social} href={`#${social.toLowerCase()}`} className="w-10 h-10 rounded-full glass flex items-center justify-center text-text-muted hover:text-white hover:border-white/20 transition-all">
                  <span className="sr-only">{social}</span>
                  <div className="w-4 h-4 bg-current" style={{ maskImage: `url(/icons/${social.toLowerCase()}.svg)`, maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center' }} />
                </a>
              ))}
            </div>
          </div>
          
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h4 className="font-heading font-semibold text-white mb-6">{column.title}</h4>
              <ul className="flex flex-col gap-4">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase()}`} className="text-text-muted hover:text-white text-sm transition-colors relative group w-fit flex">
                      {link}
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-white/50 transition-all group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} OllaSuper Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-text-muted">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
