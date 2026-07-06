import { motion } from "framer-motion";
import { 
  Database, UserCheck, Megaphone, 
  Users, Settings, Briefcase, 
  LifeBuoy, Code, ChevronRight
} from "lucide-react";

export function Features() {
  const departments = [
    { name: "Research Agent", desc: "Market scans, A/B writeups, board MoM", icon: Database, color: "#7c3aed" },
    { name: "Sales Agent", desc: "Outbound, pipeline, proposals", icon: UserCheck, color: "#16a34a" },
    { name: "Marketing Agent", desc: "Posts, campaigns, case studies", icon: Megaphone, color: "#22c55e" },
    { name: "HR Agent", desc: "JDs, offers, reviews, exits", icon: Users, color: "#ff6b4a" },
    { name: "Operations Agent", desc: "SOPs, RFPs, runbooks, change mgmt", icon: Settings, color: "#52525b" },
    { name: "Finance Agent", desc: "Reports, invoices, vendor mgmt", icon: Briefcase, color: "#475569" },
    { name: "Support Agent", desc: "Tickets, escalations, refunds", icon: LifeBuoy, color: "#0d9488" },
    { name: "Engineering Agent", desc: "RFCs, post-mortems, code review", icon: Code, color: "#0066ff" },
    { name: "Chief of Staff", desc: "Briefings, OKRs, all-hands", icon: Users, color: "#c2410c" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <section id="experts" className="py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-accent-cyan font-semibold text-sm uppercase tracking-wider mb-4"
          >
            Your AI Team
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight"
          >
            Meet Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
              AI Team.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg text-text-muted leading-relaxed"
          >
            Not chatbots. Specialists. Each one with their own role, voice, and tools — ready to ship real work from day one.
          </motion.p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {departments.map((dept) => (
            <motion.div
              key={dept.name}
              variants={item}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group glass-card p-6 flex items-start gap-4 cursor-pointer relative overflow-hidden"
            >
              {/* Hover Glow */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl" 
                style={{ background: `radial-gradient(circle at center, ${dept.color}, transparent 70%)` }} 
              />
              
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg relative z-10"
                style={{ backgroundColor: `${dept.color}15`, color: dept.color, border: `1px solid ${dept.color}30` }}
              >
                <dept.icon size={24} />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: dept.color }} />
                  <h3 className="font-heading font-bold text-white text-lg">{dept.name}</h3>
                </div>
                <p className="text-sm text-text-muted leading-relaxed">{dept.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <button className="inline-flex items-center gap-2 text-accent-cyan font-semibold hover:text-white transition-colors group">
            See all 80 specialists 
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
