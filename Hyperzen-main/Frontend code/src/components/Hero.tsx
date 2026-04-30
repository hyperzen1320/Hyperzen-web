import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-24">
      {/* Animated gradient blobs */}
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute top-1/4 -left-20 h-96 w-96 rounded-full gradient-hero opacity-30 blur-3xl animate-blob" />
      <div className="absolute bottom-1/4 -right-20 h-96 w-96 rounded-full bg-[var(--brand-cyan)] opacity-25 blur-3xl animate-blob" style={{ animationDelay: "5s" }} />
      <div className="absolute top-1/2 left-1/2 h-72 w-72 rounded-full bg-[var(--brand-pink)] opacity-20 blur-3xl animate-blob" style={{ animationDelay: "10s" }} />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--brand-cyan)]" />
            <span className="text-xs font-medium tracking-wide">
              Zora Hyperzen Innovation Pvt Ltd
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6"
          >
            Innovating the{" "}
            <span className="gradient-text animate-gradient">Future</span>
            <br />
            with AI &amp; Digital Solutions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            We craft intelligent products, scalable platforms, and unforgettable
            digital experiences — blending AI, design, and engineering for
            startups ready to lead.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full gradient-hero px-7 py-3.5 text-base font-semibold text-white transition-smooth hover:scale-105 hover:glow"
            >
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 glass rounded-full px-7 py-3.5 text-base font-semibold transition-smooth hover:scale-105"
            >
              Explore Services
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-20 grid grid-cols-3 max-w-2xl mx-auto gap-6"
          >
            {[
              { k: "120+", v: "Projects" },
              { k: "50+", v: "Clients" },
              { k: "99%", v: "Success Rate" },
            ].map((s) => (
              <div key={s.v} className="text-center">
                <div className="text-2xl md:text-3xl font-bold gradient-text">{s.k}</div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}