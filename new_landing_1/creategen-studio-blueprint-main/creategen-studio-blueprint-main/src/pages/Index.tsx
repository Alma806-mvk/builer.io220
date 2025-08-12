import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Sparkles,
  LineChart,
  ClipboardList,
  Image as ImageIcon,
  Calendar as CalendarIcon,
  GitBranch,
  Quote,
  Check,
} from "lucide-react";
import heroImage from "@/assets/creategen-hero.jpg";
import workflowImage from "@/assets/creategen-workflow.jpg";
import GlowField from "@/components/GlowField";

const SocialProof = () => (
  <section aria-label="Trusted by creators" className="py-10">
    <div className="container mx-auto px-4">
      <div className="flex flex-col items-center gap-6">
        <p className="text-sm text-muted-foreground">Trusted by creator‑entrepreneurs and small teams</p>
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 text-muted-foreground/80 text-sm">
          {[
            "Nova Labs",
            "PixelForge",
            "Lumen Co",
            "Orbit Media",
            "StudioQ",
            "Northwave",
          ].map((brand) => (
            <li
              key={brand}
              className="justify-self-center px-3 py-1 rounded border border-white/5 bg-white/5"
            >
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

const FeatureItem = ({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
}) => (
  <div className="flex items-start gap-4">
    <div className="mt-1 rounded-md border border-white/10 bg-gradient-to-br from-[hsl(var(--accent-start)/0.15)] to-[hsl(var(--accent-end)/0.15)] p-2">
      <Icon className="h-5 w-5" />
    </div>
    <div>
      <h4 className="font-medium">{title}</h4>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </div>
  </div>
);

const Index = () => {
  // Canonical tag for SEO (overrides default)
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>("link[rel='canonical']");
    if (link) {
      link.href = window.location.origin + "/";
    } else {
      const l = document.createElement("link");
      l.setAttribute("rel", "canonical");
      l.setAttribute("href", window.location.origin + "/");
      document.head.appendChild(l);
    }
  }, []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "CreateGen Studio",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "CreateGen Studio is the confident co‑pilot for creator‑entrepreneurs: plan insights, generate content, and organize your studio in one AI command center.",
    offers: [
      {
        "@type": "Offer",
        name: "Free",
        price: "0",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "Creator Pro",
        price: "29",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "Agency Pro",
        price: "79",
        priceCurrency: "USD",
      },
    ],
    brand: {
      "@type": "Brand",
      name: "CreateGen Studio",
    },
    url: typeof window !== "undefined" ? window.location.href : "https://creategen.studio/",
    image: heroImage,
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-white/5">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-gradient-to-br from-[hsl(var(--accent-start))] to-[hsl(var(--accent-end))]" aria-hidden />
            <span className="font-display text-lg">CreateGen Studio</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-foreground transition-colors">Stories</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="hero" className="hidden sm:inline-flex">Sign in</Button>
            <Button variant="brand">Get started for free</Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--accent-start)/0.15),transparent_60%)]" aria-hidden />
          <div className="container mx-auto px-4 pt-20 pb-10 md:pt-28 md:pb-16 relative">
            <GlowField />
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="space-y-6">
                <h1 className="font-display text-4xl md:text-5xl leading-tight">
                  Your AI Command Center for
                  <span className="block bg-gradient-to-r from-[hsl(var(--accent-start))] to-[hsl(var(--accent-end))] bg-clip-text text-transparent">Creator‑Entrepreneurs</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-prose">
                  CreateGen Studio is the confident co‑pilot that brings insights, creation, and organization into one minimalist, powerful workspace.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant="brand" size="lg">Get started for free</Button>
                  <Button variant="outline" size="lg" className="backdrop-blur">View interactive demo</Button>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Sparkles className="h-4 w-4" /> No credit card required
                  </div>
                  <div className="hidden sm:flex items-center gap-1">
                    <Check className="h-4 w-4" /> Cancel anytime
                  </div>
                </div>
              </div>

              <div className="relative">
                <Card className="border-white/10 bg-white/5 backdrop-blur supports-[backdrop-filter]:bg-white/5 shadow-xl">
                  <CardContent className="p-2 md:p-4">
                    <img
                      src={heroImage}
                      alt="CreateGen Studio dashboard demo with insights, generator, canvas and studio hub"
                      className="rounded-md shadow-2xl w-full h-auto"
                      loading="eager"
                    />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <SocialProof />

        {/* Problem / Solution */}
        <section id="problem" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-card/60 border-white/10">
                <CardHeader>
                  <CardTitle className="text-xl">Yesterday: chaos and context‑switching</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FeatureItem icon={GitBranch} title="Disconnected tools" desc="Charts, notes, prompts, and assets all live in different tabs." />
                  <FeatureItem icon={ClipboardList} title="Fragile workflows" desc="Manual copy‑paste between systems wastes time and breaks focus." />
                  <FeatureItem icon={ImageIcon} title="Design friction" desc="Visual production blocked by scattered assets and ad‑hoc file names." />
                </CardContent>
              </Card>

              <Card className="bg-card/60 border-white/10">
                <CardHeader>
                  <CardTitle className="text-xl">Today with CreateGen: unified mission control</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FeatureItem icon={LineChart} title="Insight & Strategy" desc="Trends, YouTube analysis, and a planner that turns data into direction." />
                  <FeatureItem icon={Sparkles} title="Creative Generation" desc="Generator + AI Assistant that helps you draft, iterate, and refine fast." />
                  <FeatureItem icon={CalendarIcon} title="Plan & Organize" desc="Studio Hub, Calendar, and History keep every asset and decision in one place." />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How it works / Feature showcase */}
        <section id="features" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mb-8">
              <h2 className="font-display text-3xl md:text-4xl">From insight to publish — one flow</h2>
              <p className="text-muted-foreground mt-3">
                Strategy informs creation, creation feeds organization. Repeat with momentum.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <img
                  src={workflowImage}
                  alt="Workflow: Insight & Strategy → Creative Generation → Organization"
                  className="rounded-lg border border-white/10 shadow-xl w-full h-auto"
                  loading="lazy"
                />
              </div>
              <div className="grid gap-6">
                <FeatureItem icon={LineChart} title="Insight & Strategy" desc="Trends, YT analysis, and a focused planner keep you decisive." />
                <FeatureItem icon={Sparkles} title="Generate & Iterate" desc="Use the Generator and AI Assistant to explore variants quickly." />
                <FeatureItem icon={ImageIcon} title="Visual Workspace" desc="Canvas and Thumbnails bring ideas to life without leaving the flow." />
                <FeatureItem icon={CalendarIcon} title="Plan & Organize" desc="Studio Hub, Calendar, and History to manage releases end‑to‑end." />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-16 md:py-24 bg-[radial-gradient(ellipse_at_center,hsl(var(--accent-start)/0.12),transparent_60%)]">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Quote className="mx-auto h-8 w-8 mb-6 text-muted-foreground" />
              <p className="text-xl md:text-2xl leading-relaxed">
                “CreateGen is my creative autopilot. I finally ship faster without sacrificing quality — everything I need lives in one clean place.”
              </p>
              <p className="mt-4 text-sm text-muted-foreground">Ava M., YouTube Creator & Studio Owner</p>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-3xl md:text-4xl">Simple, transparent pricing</h2>
              <p className="text-muted-foreground mt-3">Start free. Upgrade when you grow. Cancel anytime.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Free */}
              <Card className="bg-card/60 border-white/10 flex flex-col">
                <CardHeader>
                  <CardTitle>Free</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <div className="text-3xl font-display">$0<span className="text-base font-normal text-muted-foreground">/mo</span></div>
                  <ul className="mt-4 space-y-2 text-sm">
                    <li className="flex items-center gap-2"><Check className="h-4 w-4" /> Starter Kit of AI tools</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4" /> Limited monthly generations</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4" /> Basic templates</li>
                  </ul>
                  <Button variant="brand" className="mt-6">Get started</Button>
                </CardContent>
              </Card>

              {/* Creator Pro */}
              <Card className="relative bg-card/60 border-white/10 flex flex-col outline outline-2 outline-offset-0 outline-[hsl(var(--accent-start)/0.4)]">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-[hsl(var(--accent-start))] to-[hsl(var(--accent-end))] text-[11px] text-accent-foreground border border-white/10">
                  Most Popular
                </div>
                <CardHeader>
                  <CardTitle>Creator Pro</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <div className="text-3xl font-display">$29<span className="text-base font-normal text-muted-foreground">/mo</span></div>
                  <ul className="mt-4 space-y-2 text-sm">
                    <li className="flex items-center gap-2"><Check className="h-4 w-4" /> Larger monthly credit allowance</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4" /> All Pro templates</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4" /> Advanced features for solo creators</li>
                  </ul>
                  <Button variant="brand" className="mt-6">Choose Pro</Button>
                </CardContent>
              </Card>

              {/* Agency Pro */}
              <Card className="bg-card/60 border-white/10 flex flex-col">
                <CardHeader>
                  <CardTitle>Agency Pro</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <div className="text-3xl font-display">$79<span className="text-base font-normal text-muted-foreground">/mo</span></div>
                  <ul className="mt-4 space-y-2 text-sm">
                    <li className="flex items-center gap-2"><Check className="h-4 w-4" /> Highest credit limits</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4" /> Team collaboration features</li>
                    <li className="flex items-center gap-2"><Check className="h-4 w-4" /> Access to Ultimate templates</li>
                  </ul>
                  <Button variant="outline" className="mt-6">Talk to sales</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-r from-[hsl(var(--accent-start)/0.15)] to-[hsl(var(--accent-end)/0.15)] p-10 md:p-14 text-center">
              <h3 className="font-display text-2xl md:text-3xl">Build your creative momentum</h3>
              <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">Start free and experience a calmer, faster, more focused workflow today.</p>
              <div className="mt-6 flex justify-center">
                <Button size="lg" variant="brand">Get started for free</Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-10 border-t border-white/5">
        <div className="container mx-auto px-4 text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} CreateGen Studio</p>
          <nav className="flex gap-6">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#pricing" className="hover:text-foreground">Pricing</a>
            <a href="#" className="hover:text-foreground">Privacy</a>
          </nav>
        </div>
      </footer>
    </div>
  );
};

export default Index;
