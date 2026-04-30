import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useTestimonials } from "@/lib/testimonialsStore";

export function Testimonials() {
  const testimonials = useTestimonials();
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % testimonials.length);
  const prev = () => setI((p) => (p - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [testimonials.length]);

  useEffect(() => {
    // When a new testimonial is prepended, jump to it.
    setI(0);
  }, [testimonials.length]);

  const t = testimonials[i] ?? testimonials[0];
  if (!t) return null;

  return (
    <section id="testimonials" className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-[600px] rounded-full gradient-hero opacity-10 blur-3xl" />
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="inline-flex glass rounded-full px-4 py-1.5 mb-5 text-xs font-medium">
            Testimonials
          </div>
          <h2 className="text-4xl md:text-6xl font-bold">
            Loved by <span className="gradient-text">founders worldwide</span>
          </h2>
        </motion.div>

        <div className="relative glass rounded-3xl p-8 md:p-14 shadow-card">
          <Quote className="absolute top-6 left-6 h-10 w-10 text-[var(--brand-violet)] opacity-30" />

          <div className="relative min-h-[260px] md:min-h-[200px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="text-center w-full"
              >
                <div className="flex justify-center gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-[var(--brand-cyan)] text-[var(--brand-cyan)]" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-medium leading-relaxed mb-8">
                  "{t.quote}"
                </p>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              aria-label="Previous"
              className="glass rounded-full p-3 transition-smooth hover:scale-110 hover:gradient-hero hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  aria-label={`Go to ${k + 1}`}
                  className={`h-2 rounded-full transition-smooth ${
                    k === i ? "w-8 gradient-hero" : "w-2 bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next"
              className="glass rounded-full p-3 transition-smooth hover:scale-110 hover:gradient-hero hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}