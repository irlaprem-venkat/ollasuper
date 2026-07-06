import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "OllaSuper has completely transformed how our sales team operates. The SDR Agent alone booked 40% more meetings in its first month while keeping our CRM perfectly tidy.",
    author: "Sarah Jenkins",
    role: "VP of Sales, TechFlow",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    quote: "The SEO Agent found and fixed cannibalization issues we didn't even know we had. Our organic traffic is up 60% since we deployed it.",
    author: "Michael Chen",
    role: "Head of Growth, ScaleUp",
    avatar: "https://i.pravatar.cc/150?u=michael"
  },
  {
    quote: "Having the HR Agent draft JDs, screen candidates, and handle onboarding has saved our team hundreds of hours. It's like having a 10x recruiter on staff 24/7.",
    author: "Elena Rodriguez",
    role: "Chief People Officer, Innovate",
    avatar: "https://i.pravatar.cc/150?u=elena"
  },
  {
    quote: "The Chief of Staff expert helps me prep for board meetings in minutes instead of days. The quality of the pre-reads it generates is consistently outstanding.",
    author: "David Kim",
    role: "CEO, NextGen",
    avatar: "https://i.pravatar.cc/150?u=david"
  },
  {
    quote: "Multi-agent handoff is the real game-changer. Watching the Sales Agent pass a closed won deal to the Finance Agent for invoicing is pure magic.",
    author: "Rachel Foster",
    role: "COO, Nexus",
    avatar: "https://i.pravatar.cc/150?u=rachel"
  }
];

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    
    // Auto-scroll logic
    const autoplayInterval = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    
    return () => {
      clearInterval(autoplayInterval);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Trusted by modern teams.
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            See how companies are building their AI workforce to scale operations efficiently.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Gradient Masks */}
          <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none" />

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6 py-8 px-4">
              {testimonials.map((testimonial, i) => (
                <div 
                  key={i}
                  className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0"
                >
                  <div className="glass-card h-full p-8 relative group hover:-translate-y-2 transition-transform duration-300">
                    <Quote className="absolute top-6 right-6 w-8 h-8 text-white/5 group-hover:text-accent-purple/20 transition-colors" />
                    
                    <p className="text-white/80 leading-relaxed mb-8 relative z-10">
                      "{testimonial.quote}"
                    </p>
                    
                    <div className="flex items-center gap-4 mt-auto">
                      <img 
                        src={testimonial.avatar} 
                        alt={testimonial.author}
                        className="w-12 h-12 rounded-full border-2 border-white/10"
                        loading="lazy"
                      />
                      <div>
                        <h4 className="font-semibold text-white">{testimonial.author}</h4>
                        <p className="text-sm text-text-muted">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => emblaApi?.scrollTo(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  selectedIndex === i ? "w-6 bg-accent-purple" : "bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
