import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: 'Jan', tasks: 4000, revenue: 2400 },
  { name: 'Feb', tasks: 3000, revenue: 1398 },
  { name: 'Mar', tasks: 2000, revenue: 9800 },
  { name: 'Apr', tasks: 2780, revenue: 3908 },
  { name: 'May', tasks: 1890, revenue: 4800 },
  { name: 'Jun', tasks: 2390, revenue: 3800 },
  { name: 'Jul', tasks: 3490, revenue: 4300 },
];

export function ProductShowcase() {
  return (
    <section className="py-32 relative overflow-hidden bg-primary/50">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-accent-purple font-semibold text-sm uppercase tracking-wider mb-4"
            >
              Work They Deliver
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight"
            >
              The work that ships.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-text-muted leading-relaxed mb-8"
            >
              Not summaries. Not drafts. The actual deliverables that go to boards, investors, customers and teams. Built for the next generation of operating teams.
            </motion.p>
            
            <div className="flex flex-col gap-4">
              {[
                { title: "Investor Update", tag: "Investor Relations", color: "#d97706" },
                { title: "Q3 Board Pre-Read", tag: "Chief of Staff", color: "#7c3aed" },
                { title: "23-touch ABM Sequence", tag: "SDR Agent", color: "#16a34a" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  className="glass p-5 rounded-xl border-l-4 group hover:bg-white/5 transition-colors cursor-pointer"
                  style={{ borderLeftColor: item.color }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: item.color }}>{item.tag}</span>
                    <span className="text-xs text-text-muted group-hover:text-white transition-colors">See sample &rarr;</span>
                  </div>
                  <h4 className="font-heading font-semibold text-lg text-white">{item.title}</h4>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="perspective-[1000px]"
          >
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-accent-purple/20 transform-gpu">
              <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/20">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-accent-purple/20 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-accent-purple animate-pulse" />
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-white">Live Agents Activity</h5>
                    <p className="text-xs text-text-muted">1.2M Tasks completed weekly</p>
                  </div>
                </div>
                <div className="px-3 py-1 rounded-full bg-accent-green/20 text-accent-green text-xs font-medium">
                  System Nominal
                </div>
              </div>
              
              <div className="p-6 h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#cbd5e1" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#cbd5e1" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0F172A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#06B6D4" fillOpacity={1} fill="url(#colorRevenue)" />
                    <Area type="monotone" dataKey="tasks" stroke="#7C3AED" fillOpacity={1} fill="url(#colorTasks)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-3 border-t border-white/5 divide-x divide-white/5 bg-black/20">
                <div className="p-4 text-center">
                  <div className="text-2xl font-bold text-white mb-1">30</div>
                  <div className="text-xs text-text-muted">AI Specialists</div>
                </div>
                <div className="p-4 text-center">
                  <div className="text-2xl font-bold text-white mb-1">9</div>
                  <div className="text-xs text-text-muted">Departments</div>
                </div>
                <div className="p-4 text-center">
                  <div className="text-2xl font-bold text-white mb-1">120+</div>
                  <div className="text-xs text-text-muted">Output Types</div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
