import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { WhyUs } from "@/components/WhyUs";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hyperzen — Innovating the Future with AI & Digital Solutions" },
      { name: "description", content: "Zora Hyperzen Innovation Pvt Ltd — AI, web, mobile, SaaS, design & growth. We build intelligent products for ambitious startups." },
      { property: "og:title", content: "Hyperzen — AI & Digital Innovation Studio" },
      { property: "og:description", content: "We craft AI-powered products, scalable platforms & beautiful digital experiences." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <WhyUs />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
