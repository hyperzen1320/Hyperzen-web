import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Target, Eye } from "lucide-react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toLocaleString() + suffix);
  useEffect(() => {
    if (inView) animate(mv, to, { duration: 2, ease: [0.16, 1, 0.3, 1] });
  }, [inView, mv, to]);
  return <motion.span ref={ref}>{rounded}</motion.span>;
}

const stats = [
  { value: 120, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "+", label: "Happy Clients" },
  { value: 99, suffix: "%", label: "Success Rate" },
  { value: 24, suffix: "/7", label: "Support" },
];

export function About() {
  return (
    <section id="about" className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute top-1/2 left-0 h-96 w-96 rounded-full bg-[var(--brand-violet)] opacity-10 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex glass rounded-full px-4 py-1.5 mb-5 text-xs font-medium">
              About Hyperzen
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Building the <span className="gradient-text">next generation</span> of digital products
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Hyperzen is the engineering & design studio of Zora Hyperzen Innovation Pvt Ltd.
              We partner with founders and enterprises to ship AI-powered products that move
              metrics — fast, focused, and beautifully crafted.
            </p>

            <div className="space-y-5">
              <div className="glass rounded-2xl p-5 flex gap-4">
                <div className="flex-shrink-0 rounded-xl gradient-hero p-3 h-fit">
                  <Target className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Our Mission</h3>
                  <p className="text-sm text-muted-foreground">
                    Empower every business with intelligent, accessible technology
                    that turns bold ideas into measurable outcomes.
                  </p>
                </div>
              </div>
              <div className="glass rounded-2xl p-5 flex gap-4">
                <div className="flex-shrink-0 rounded-xl gradient-hero p-3 h-fit">
                  <Eye className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Our Vision</h3>
                  <p className="text-sm text-muted-foreground">
                    To become the most trusted innovation partner for ambitious
                    startups shaping tomorrow's digital economy.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`glass rounded-3xl p-8 transition-smooth hover:-translate-y-2 hover:glow ${
                  i % 2 === 1 ? "translate-y-8" : ""
                }`}
              >
                <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}