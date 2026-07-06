import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";

const faqs = [
  {
    question: "What is an AI Agent versus an Expert?",
    answer: "Experts are chat-driven specialists you consult with for advice, drafts, and strategies. Agents run in the background on a schedule (or trigger) to execute real actions across your integrated tools, pausing only when they need your approval."
  },
  {
    question: "Do I need to train the AI models?",
    answer: "No. Our 80 Experts and 6 Agents come pre-trained on industry best practices and specific departmental workflows. You only need to provide them with your company's context and connect your tools."
  },
  {
    question: "Is my company's data secure?",
    answer: "Enterprise-grade security is built-in. We are SOC2 compliant, data is encrypted at rest and in transit, and we never use your proprietary data to train our foundational models without explicit permission."
  },
  {
    question: "Can agents communicate with each other?",
    answer: "Yes. Our multi-agent handoff feature allows the Sales Agent to pass a closed deal to the HR Agent for onboarding, creating seamless end-to-end autonomous workflows."
  },
  {
    question: "What happens when I run out of credits?",
    answer: "On the Free plan, your Agents will pause until the next billing cycle, but Experts remain available for basic queries. Pro and Enterprise plans feature unlimited credits."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-heading font-bold mb-4"
          >
            Frequently asked questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-text-muted text-lg"
          >
            Everything you need to know about the product and billing.
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "glass-card border rounded-2xl overflow-hidden transition-all duration-300",
                openIndex === i ? "border-accent-purple/30 bg-card/80" : "border-white/5"
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-heading font-semibold text-lg text-white">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={cn(
                    "w-5 h-5 text-text-muted transition-transform duration-300",
                    openIndex === i ? "rotate-180 text-accent-purple" : ""
                  )} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-text-muted leading-relaxed border-t border-white/5 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
