
import { motion } from "framer-motion";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { tsParticles } from "@tsparticles/engine";
import { ArrowRight, Play } from "lucide-react";

loadSlim(tsParticles);

export function Hero() {
  // Engine is initialized globally above

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-32 pb-20 overflow-hidden">
      {/* Background Particles */}
      <Particles
          id="tsparticles"
          className="absolute inset-0 -z-10"
          options={{
            background: {
              color: { value: "transparent" },
            },
            fpsLimit: 60,
            interactivity: {
              events: {
                onHover: { enable: true, mode: "bubble" },
              },
              modes: {
                bubble: { distance: 250, size: 4, duration: 2, opacity: 0.8 },
              },
            },
            particles: {
              color: { value: ["#7C3AED", "#06B6D4", "#6366F1"] },
              links: {
                color: "#ffffff",
                distance: 150,
                enable: true,
                opacity: 0.1,
                width: 1,
              },
              move: {
                direction: "none",
                enable: true,
                outModes: { default: "bounce" },
                random: true,
                speed: 1,
                straight: false,
              },
              number: { density: { enable: true }, value: 60 },
              opacity: { value: 0.3 },
              shape: { type: "circle" },
              size: { value: { min: 1, max: 3 } },
            },
            detectRetina: true,
          }}
        />

      {/* Aurora Gradients */}
      <div className="absolute top-0 left-1/4 w-1/2 h-[500px] bg-accent-purple/20 blur-[150px] rounded-full pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-0 right-1/4 w-1/3 h-[400px] bg-accent-cyan/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-accent-purple/30 text-sm font-medium text-white mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-accent-cyan animate-pulse"></span>
          AI Workforce Platform
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tighter leading-[1.1] mb-6 max-w-5xl"
        >
          Build Your <br className="hidden md:block" />
          <span className="text-gradient-accent">AI Workforce.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-text-muted max-w-3xl mb-10 leading-relaxed"
        >
          <strong className="text-white font-semibold">80 Experts</strong> that advise across Sales, HR, SEO, Legal, Finance and 25 more — plus <strong className="text-white font-semibold">6 Agents</strong> that run on schedules and take real actions with your approval.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-12"
        >
          <button className="group relative px-8 py-4 bg-white text-primary rounded-full font-semibold text-lg overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto shadow-[0_0_40px_rgba(255,255,255,0.3)]">
            <span className="relative z-10 flex items-center justify-center gap-2">
              Start Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan via-accent-indigo to-accent-purple opacity-0 group-hover:opacity-10 transition-opacity" />
          </button>
          
          <button className="group px-8 py-4 glass rounded-full font-semibold text-lg text-white hover:bg-white/10 transition-colors w-full sm:w-auto flex items-center justify-center gap-2">
            <Play className="w-5 h-5 fill-white/80 group-hover:fill-white transition-colors" />
            Watch Demo
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-6 md:gap-12 text-sm text-text-muted font-medium mb-16"
        >
          {['No credit card required', 'Enterprise ready', 'Multi-agent collaboration'].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple">
                ✓
              </div>
              {item}
            </div>
          ))}
        </motion.div>

        {/* Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, type: "spring", stiffness: 50 }}
          className="w-full max-w-6xl relative perspective-[2000px]"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent z-20 h-full translate-y-1/2" />
          
          <motion.div 
            animate={{ 
              rotateX: [10, 5, 10],
              y: [0, -10, 0]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="rounded-xl border border-white/10 bg-card/80 backdrop-blur-md overflow-hidden shadow-2xl shadow-accent-purple/20 transform-gpu"
          >
            {/* Browser Header */}
            <div className="h-12 border-b border-white/5 flex items-center px-4 gap-4 bg-black/40">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 mx-4 bg-white/5 rounded-md h-6 flex items-center justify-center">
                <span className="text-xs text-text-muted/50 font-mono">app.ollasuper.com</span>
              </div>
            </div>
            {/* Dashboard Content - Simplified Mockup */}
            <div className="p-6 grid grid-cols-12 gap-6 h-[500px]">
              <div className="col-span-3 space-y-4">
                <div className="h-10 w-full glass rounded-lg" />
                <div className="h-40 w-full glass rounded-lg" />
                <div className="h-40 w-full glass rounded-lg" />
              </div>
              <div className="col-span-9 flex flex-col gap-4">
                <div className="h-20 w-full glass rounded-xl flex items-center px-6 gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent-green/20" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-1/4 bg-white/10 rounded" />
                    <div className="h-3 w-1/3 bg-white/5 rounded" />
                  </div>
                </div>
                <div className="flex-1 w-full glass rounded-xl" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
