import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send, ArrowLeft, CheckCircle2, Sparkles, Loader2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Hyperzen" },
      { name: "description", content: "Get in touch with Hyperzen — let's build something amazing together." },
      { property: "og:title", content: "Contact Hyperzen" },
      { property: "og:description", content: "Reach out to discuss your AI, web, mobile, or SaaS project." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  subject: z.string().trim().min(2, "Add a short subject").max(150),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1500),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  // Initialize EmailJS
  useEffect(() => {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (publicKey) {
      emailjs.init(publicKey);
    }
  }, []);

  const onChange = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }

    setLoading(true);
    try {
      // EmailJS configuration from environment variables
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

      console.log('EmailJS Config:', { serviceId, templateId, hasPublicKey: !!import.meta.env.VITE_EMAILJS_PUBLIC_KEY });

      if (!serviceId || !templateId) {
        throw new Error('EmailJS configuration is missing. Please check your .env file.');
      }

      // Prepare email data
      const emailData = {
        from_name: form.name,
        from_email: form.email,
        subject: form.subject,
        message: form.message,
        to_email: 'zorahyperzen@gmail.com', // Primary recipient
      };

      console.log('Sending email to primary recipient:', emailData);

      // Send email to first address
      const result1 = await emailjs.send(serviceId, templateId, emailData);
      console.log('Primary email sent successfully:', result1);

      // Send email to second address
      const emailData2 = { ...emailData, to_email: 'hyperzen360@gmail.com' };
      console.log('Sending email to secondary recipient:', emailData2);

      const result2 = await emailjs.send(serviceId, templateId, emailData2);
      console.log('Secondary email sent successfully:', result2);

      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error('Email sending failed:', err);
      let errorMessage = 'Failed to send message. Please try again or contact us directly.';

      if (err instanceof Error) {
        errorMessage = `Email sending failed: ${err.message}`;
        console.error('Error details:', err);
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-20 -left-20 h-96 w-96 rounded-full gradient-hero opacity-20 blur-3xl animate-blob" />
        <div className="absolute top-40 -right-20 h-96 w-96 rounded-full bg-[var(--brand-cyan)] opacity-15 blur-3xl animate-blob" style={{ animationDelay: "5s" }} />

        <div className="relative mx-auto max-w-6xl">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth mb-8">
            <ArrowLeft className="h-4 w-4" /> Back home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-5 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5 text-[var(--brand-cyan)]" />
              Let's talk
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Get in <span className="gradient-text">touch</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Tell us about your idea — we'll get back within one business day.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2 space-y-4"
            >
              {[
                { Icon: Mail, label: "Email", value: "hello@hyperzen.com" },
                { Icon: Phone, label: "Phone", value: "+91 6381595551" },
                { Icon: MapPin, label: "Location", value: "Bengaluru India" },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="glass rounded-2xl p-5 flex items-start gap-4 transition-smooth hover:-translate-y-1 hover:shadow-card">
                  <div className="rounded-xl gradient-hero p-3">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{label}</div>
                    <div className="font-semibold">{value}</div>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.form
              onSubmit={submit}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-3 glass rounded-3xl p-8 space-y-4 shadow-card"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={onChange("name")}
                    maxLength={100}
                    placeholder="Jane Doe"
                    className="w-full glass rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-violet)] transition-smooth"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={onChange("email")}
                    maxLength={255}
                    placeholder="jane@company.com"
                    className="w-full glass rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-violet)] transition-smooth"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={onChange("subject")}
                  maxLength={150}
                  placeholder="Project inquiry"
                  className="w-full glass rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-violet)] transition-smooth"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Message</label>
                <textarea
                  value={form.message}
                  onChange={onChange("message")}
                  rows={6}
                  maxLength={1500}
                  placeholder="Tell us about your project..."
                  className="w-full glass rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-violet)] transition-smooth resize-none"
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-full gradient-hero px-6 py-3 text-sm font-semibold text-white transition-smooth hover:scale-105 hover:glow disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {loading ? "Sending..." : "Send Message"}
                </button>
                {sent && (
                  <span className="inline-flex items-center gap-1.5 text-sm text-[var(--brand-cyan)]">
                    <CheckCircle2 className="h-4 w-4" /> Message sent!
                  </span>
                )}
              </div>
            </motion.form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}