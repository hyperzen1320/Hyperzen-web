import { useEffect, useState } from "react";

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

const SEED: Testimonial[] = [
  {
    quote:
      "Hyperzen rebuilt our platform in 6 weeks and tripled our conversions. The team operates like a true product partner, not a vendor.",
    name: "Aarav Mehta",
    role: "CEO, NeuroPilot",
  },
  {
    quote:
      "From AI strategy to a polished mobile app — they shipped what other agencies couldn't even scope. Genuinely world-class.",
    name: "Sara Khan",
    role: "Founder, Pulse Health",
  },
  {
    quote:
      "Their design sensibility is unmatched. Our investors keep asking who built this. Hyperzen, every time.",
    name: "Daniel Reyes",
    role: "CTO, ZenCart",
  },
  {
    quote:
      "Fast, transparent, deeply technical. We extended our contract twice — and we don't say that lightly.",
    name: "Priya Nair",
    role: "Head of Product, Vortex",
  },
];

const STORAGE_KEY = "hyperzen.testimonials.v1";
const EVENT = "hyperzen:testimonials:updated";

function read(): Testimonial[] {
  if (typeof window === "undefined") return SEED;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED;
    const parsed = JSON.parse(raw) as Testimonial[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED;
  } catch {
    return SEED;
  }
}

function write(list: Testimonial[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function addTestimonial(t: Testimonial) {
  const next = [t, ...read()];
  write(next);
}

export function useTestimonials(): Testimonial[] {
  const [list, setList] = useState<Testimonial[]>(SEED);
  useEffect(() => {
    setList(read());
    const onUpdate = () => setList(read());
    window.addEventListener(EVENT, onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      window.removeEventListener(EVENT, onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);
  return list;
}