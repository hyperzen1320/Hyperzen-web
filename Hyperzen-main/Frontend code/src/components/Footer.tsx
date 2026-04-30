import { Sparkles, Linkedin, Github, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { FeedbackForm } from "./FeedbackForm";

const quickLinks = [
  { label: "Services", href: "/#services", to: null as string | null },
  { label: "About", href: "/#about", to: null },
  { label: "Why Us", href: "/#why", to: null },
  { label: "Testimonials", href: "/#testimonials", to: null },
  { label: "Contact Us", href: null, to: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 py-16 px-4 sm:px-6 lg:px-8 mt-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-4">
            <a href="#home" className="inline-flex items-center gap-2 mb-4">
              <img 
                src="/hyperzen-logo.png" 
                alt="Hyperzen Logo" 
                className="h-6 w-6 object-contain"
              />
              <span className="font-display text-xl font-bold">
                Hyper<span className="gradient-text">zen</span>
              </span>
            </a>
            <p className="text-sm text-muted-foreground max-w-sm mb-6">
              Zora Hyperzen Innovation Pvt Ltd — building the future of AI &
              digital products with founders worldwide.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/company/hyperzen/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="glass rounded-full p-2.5 transition-smooth hover:scale-110 hover:gradient-hero hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/hyperzen.in/?utm_source=ig_web_button_share_sheet"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="glass rounded-full p-2.5 transition-smooth hover:scale-110 hover:gradient-hero hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/hyperzen1320"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="glass rounded-full p-2.5 transition-smooth hover:scale-110 hover:gradient-hero hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  {l.to ? (
                    <Link to={l.to} className="hover:text-foreground transition-smooth">
                      {l.label}
                    </Link>
                  ) : (
                    <a href={l.href!} className="hover:text-foreground transition-smooth">
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[var(--brand-cyan)]" />
                hello@hyperzen.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[var(--brand-cyan)]" />
                +91 6381595551
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[var(--brand-cyan)]" />
                Bengaluru India
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <FeedbackForm />
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Zora Hyperzen Innovation Pvt Ltd. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-smooth">Privacy</a>
            <a href="#" className="hover:text-foreground transition-smooth">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}