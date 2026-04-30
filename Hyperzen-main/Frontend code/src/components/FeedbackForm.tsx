import { useState } from "react";
import { z } from "zod";
import { Send, CheckCircle2 } from "lucide-react";
import { addTestimonial } from "@/lib/testimonialsStore";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(60, "Name too long"),
  role: z.string().trim().min(2, "Please add your role").max(80, "Role too long"),
  quote: z.string().trim().min(10, "Feedback must be at least 10 characters").max(400, "Feedback too long"),
});

export function FeedbackForm() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [quote, setQuote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = schema.safeParse({ name, role, quote });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    addTestimonial(parsed.data);
    setName("");
    setRole("");
    setQuote("");
    setDone(true);
    setTimeout(() => setDone(false), 3500);
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <h4 className="font-semibold mb-1">Share Your Feedback</h4>
      <p className="text-xs text-muted-foreground mb-3">
        Featured live in the testimonials carousel above.
      </p>
      <div className="grid grid-cols-2 gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          maxLength={60}
          className="glass rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-violet)] transition-smooth"
        />
        <input
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Role, Company"
          maxLength={80}
          className="glass rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-violet)] transition-smooth"
        />
      </div>
      <textarea
        value={quote}
        onChange={(e) => setQuote(e.target.value)}
        placeholder="What did you love about working with Hyperzen?"
        rows={3}
        maxLength={400}
        className="w-full glass rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[var(--brand-violet)] transition-smooth resize-none"
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
      <div className="flex items-center justify-between gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full gradient-hero px-5 py-2 text-sm font-semibold text-white transition-smooth hover:scale-105 hover:glow"
        >
          <Send className="h-3.5 w-3.5" />
          Submit
        </button>
        {done && (
          <span className="inline-flex items-center gap-1.5 text-xs text-[var(--brand-cyan)]">
            <CheckCircle2 className="h-4 w-4" />
            Thanks! Added to testimonials.
          </span>
        )}
      </div>
    </form>
  );
}