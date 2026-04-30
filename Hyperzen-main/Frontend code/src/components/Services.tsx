import { motion } from "framer-motion";
import {
  Code2, Smartphone, Bot, BrainCircuit, Search, AppWindow,
  Cloud, Palette, ImageIcon, Film,
} from "lucide-react";

const services = [
  { icon: Code2, title: "Web Development", desc: "Blazing-fast, modern websites built with React, Next.js & TanStack." },
  { icon: Smartphone, title: "App Development", desc: "Native-feel iOS & Android apps that delight from first tap." },
  { icon: Bot, title: "AI Automation", desc: "Workflows, chatbots & agents that work 24/7 so your team doesn't." },
  { icon: BrainCircuit, title: "Machine Learning", desc: "Custom ML models — recommendations, vision, NLP, prediction." },
  { icon: Search, title: "SEO", desc: "Rank higher with technical SEO, content strategy & link building." },
  { icon: AppWindow, title: "ASO", desc: "App store optimization that turns impressions into installs." },
  { icon: Cloud, title: "SaaS Development", desc: "End-to-end SaaS — auth, billing, dashboards, infra at scale." },
  { icon: Palette, title: "Logo Design", desc: "Distinctive marks crafted to make your brand unforgettable." },
  { icon: ImageIcon, title: "Graphic Design", desc: "Posters, social, decks — visuals that stop the scroll." },
  { icon: Film, title: "Video Editing", desc: "Cinematic edits, motion graphics, reels & ad creatives." },
];

export function Services() {
  return (
    <section id="services" className="relative py-32 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex glass rounded-full px-4 py-1.5 mb-5 text-xs font-medium tracking-wide">
            What we do
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-5">
            Services that <span className="gradient-text">scale with you</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From the first pixel to the millionth user — we cover the full stack
            of digital innovation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 5) * 0.05 }}
              className="group relative glass rounded-2xl p-6 transition-smooth hover:-translate-y-2 hover:shadow-card overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth gradient-hero -z-10" />
              <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full gradient-hero opacity-0 group-hover:opacity-30 blur-2xl transition-smooth" />
              <div className="relative">
                <div className="inline-flex rounded-xl gradient-hero p-3 mb-4 transition-smooth group-hover:scale-110 group-hover:rotate-6">
                  <s.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-white transition-smooth">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground group-hover:text-white/90 transition-smooth">
                  {s.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}