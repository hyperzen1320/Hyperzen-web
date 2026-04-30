import { motion } from "framer-motion";
import { Cpu, Zap, TrendingUp, BadgeDollarSign, Users } from "lucide-react";

const points = [
  { icon: Cpu, title: "Innovative AI Solutions", desc: "We build with the latest in LLMs, agents, and ML — not yesterday's tech." },
  { icon: Zap, title: "Fast Delivery", desc: "MVPs in weeks, not quarters. We ship early and iterate with you." },
  { icon: TrendingUp, title: "Scalable Products", desc: "Architectures designed for 10 users — and ready for 10 million." },
  { icon: BadgeDollarSign, title: "Startup-Friendly Pricing", desc: "Transparent, milestone-based pricing built for lean teams." },
  { icon: Users, title: "Expert Team Experience", desc: "Designers, engineers & strategists with a decade of shipped products." },
];

export function WhyUs() {
  return (
    <section id="why" className="relative py-32 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex glass rounded-full px-4 py-1.5 mb-5 text-xs font-medium">
            Why Hyperzen
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-5">
            The edge your <span className="gradient-text">startup deserves</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Five reasons founders and product leaders choose us to build what's next.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--brand-violet)] to-transparent" />

          {points.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`relative mb-10 md:mb-16 flex md:items-center ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full gradient-hero blur-md animate-pulse-glow" />
                  <div className="relative h-4 w-4 rounded-full gradient-hero border-2 border-background" />
                </div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block md:w-1/2" />

              {/* Card */}
              <div className={`pl-20 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:pl-12" : "md:pr-12"}`}>
                <div className="group glass rounded-2xl p-6 transition-smooth hover:-translate-y-1 hover:shadow-card">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="rounded-xl gradient-hero p-2.5 transition-smooth group-hover:rotate-12">
                      <p.icon className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold">{p.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{p.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}