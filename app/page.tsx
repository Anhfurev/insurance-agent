"use client";

import React, { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-secondary">
              <span className="text-sm font-bold text-white">IA</span>
            </div>
            <span className="text-lg font-semibold">InsureAI</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden gap-8 md:flex">
            <a href="#features" className="text-sm text-muted-foreground transition hover:text-foreground">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-muted-foreground transition hover:text-foreground">
              How it Works
            </a>
            <a href="#pricing" className="text-sm text-muted-foreground transition hover:text-foreground">
              Pricing
            </a>
            <a href="#faq" className="text-sm text-muted-foreground transition hover:text-foreground">
              FAQ
            </a>
          </div>

          <div className="hidden gap-3 md:flex">
            <button className="rounded-full border border-border px-4 py-2 text-sm font-medium transition hover:bg-muted">
              Sign In
            </button>
            <button className="rounded-full bg-gradient-to-r from-accent to-accent-secondary px-4 py-2 text-sm font-medium text-white transition hover:opacity-90">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex flex-col gap-1.5"
          >
            <div className={`h-0.5 w-6 bg-foreground transition ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <div className={`h-0.5 w-6 bg-foreground transition ${mobileMenuOpen ? "opacity-0" : ""}`} />
            <div className={`h-0.5 w-6 bg-foreground transition ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-border bg-background px-4 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-sm text-muted-foreground">
                Features
              </a>
              <a href="#how-it-works" className="text-sm text-muted-foreground">
                How it Works
              </a>
              <a href="#pricing" className="text-sm text-muted-foreground">
                Pricing
              </a>
              <a href="#faq" className="text-sm text-muted-foreground">
                FAQ
              </a>
              <button className="w-full rounded-full border border-border px-4 py-2 text-sm font-medium transition hover:bg-muted">
                Sign In
              </button>
              <button className="w-full rounded-full bg-gradient-to-r from-accent to-accent-secondary px-4 py-2 text-sm font-medium text-white transition hover:opacity-90">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 sm:py-32 lg:py-40">
        <div className="absolute inset-0 -z-10 opacity-40">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-background" />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-block rounded-full border border-border bg-muted/50 px-4 py-1.5 text-xs font-medium text-accent">
            ✨ Enterprise Insurance Platform
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-accent via-accent-secondary to-accent-tertiary bg-clip-text text-transparent">
              Transform Your Insurance Operations
            </span>
          </h1>

          <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
            Streamline claims, underwriting, and customer management with AI-powered insights. Enterprise-grade security with developer-friendly APIs.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <button className="group rounded-full bg-gradient-to-r from-accent to-accent-secondary px-8 py-3 font-medium text-white transition hover:shadow-lg hover:shadow-accent/25">
              Start Free Trial
              <span className="ml-2 inline-block transition group-hover:translate-x-1">→</span>
            </button>
            <button className="rounded-full border border-border bg-muted/30 px-8 py-3 font-medium transition hover:bg-muted/50">
              View Demo
            </button>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            No credit card required • 14-day free trial • Full feature access
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-20 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-border bg-muted/20 p-6 text-center">
          <div className="text-3xl font-bold text-accent">98%</div>
          <p className="mt-2 text-sm text-muted-foreground">Faster Processing</p>
        </div>
        <div className="rounded-lg border border-border bg-muted/20 p-6 text-center">
          <div className="text-3xl font-bold text-accent-secondary">10K+</div>
          <p className="mt-2 text-sm text-muted-foreground">Active Users</p>
        </div>
        <div className="rounded-lg border border-border bg-muted/20 p-6 text-center">
          <div className="text-3xl font-bold text-accent-tertiary">99.9%</div>
          <p className="mt-2 text-sm text-muted-foreground">Uptime SLA</p>
        </div>
        <div className="rounded-lg border border-border bg-muted/20 p-6 text-center">
          <div className="text-3xl font-bold text-accent">$2.1B</div>
          <p className="mt-2 text-sm text-muted-foreground">Claims Processed</p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-20 lg:py-32">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Powerful Features</h2>
          <p className="text-lg text-muted-foreground">Everything you need to modernize insurance operations</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "AI-Powered Claims", desc: "Automated claim processing with intelligent fraud detection", icon: "⚡" },
            { title: "Real-Time Analytics", desc: "Dashboard with actionable insights and performance metrics", icon: "📊" },
            { title: "Seamless Integration", desc: "Connect with existing systems via REST APIs and webhooks", icon: "🔗" },
            { title: "Enterprise Security", desc: "SOC 2 Type II, ISO 27001, and GDPR compliant", icon: "🔒" },
            { title: "Customer Portal", desc: "Self-service portal for clients to manage policies", icon: "👥" },
            { title: "Advanced Reporting", desc: "Customizable reports and compliance documentation", icon: "📄" },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="group rounded-lg border border-border bg-muted/20 p-6 transition hover:border-accent hover:bg-muted/40"
            >
              <div className="mb-4 text-3xl">{feature.icon}</div>
              <h3 className="mb-2 font-semibold">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-20 lg:py-32">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">How It Works</h2>
          <p className="text-lg text-muted-foreground">Simple setup, powerful results in three steps</p>
        </div>

        <div className="space-y-8">
          {[
            { step: "1", title: "Connect", desc: "Integrate your systems with our API in minutes" },
            { step: "2", title: "Configure", desc: "Set up workflows and configure AI models for your needs" },
            { step: "3", title: "Deploy", desc: "Launch and watch efficiency improvements in real-time" },
          ].map((item, idx) => (
            <div key={idx} className="flex gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-secondary text-white font-bold">
                {item.step}
              </div>
              <div className="pt-1">
                <h3 className="mb-1 font-semibold text-lg">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:py-32">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Trusted by Leading Companies</h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 grayscale opacity-60">
          {["Acme Corp", "Global Insurance", "NextGen Underwriting", "Digital Risk", "Modern Claims"].map((company, idx) => (
            <div key={idx} className="text-sm font-semibold text-muted-foreground">
              {company}
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 lg:py-32">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Simple, Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground">Choose the plan that fits your needs</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Starter", price: "$2,999", desc: "For small teams", features: ["Up to 10,000 claims/month", "Basic analytics", "Email support"] },
            { name: "Professional", price: "$9,999", desc: "For growing businesses", features: ["Up to 100,000 claims/month", "Advanced analytics", "Priority support", "Custom integrations"], highlighted: true },
            { name: "Enterprise", price: "Custom", desc: "For large organizations", features: ["Unlimited claims", "White-label solution", "Dedicated account manager", "SLA guarantee"] },
          ].map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-lg border transition ${
                plan.highlighted
                  ? "border-accent bg-accent/5 ring-1 ring-accent/20"
                  : "border-border bg-muted/20 hover:border-border hover:bg-muted/30"
              } p-8`}
            >
              <h3 className="mb-1 text-xl font-semibold">{plan.name}</h3>
              <p className="mb-6 text-sm text-muted-foreground">{plan.desc}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.price !== "Custom" && <span className="text-muted-foreground">/month</span>}
              </div>
              <button
                className={`w-full rounded-full py-2 font-medium transition ${
                  plan.highlighted
                    ? "bg-gradient-to-r from-accent to-accent-secondary text-white hover:opacity-90"
                    : "border border-border hover:bg-muted/50"
                }`}
              >
                Get Started
              </button>
              <div className="mt-8 space-y-3">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <span className="text-accent">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="mx-auto max-w-3xl px-4 py-20 lg:py-32">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {[
            { q: "How long does implementation take?", a: "Most customers are up and running within 2-4 weeks. We provide full onboarding support." },
            { q: "What integrations do you support?", a: "We support 50+ integrations including Salesforce, ServiceNow, and major insurance platforms." },
            { q: "Is my data secure?", a: "Yes, we use enterprise-grade encryption and comply with SOC 2, ISO 27001, and GDPR standards." },
            { q: "Do you offer API access?", a: "Yes, our REST API provides full programmatic access to all platform features." },
          ].map((item, idx) => (
            <details
              key={idx}
              className="group rounded-lg border border-border bg-muted/20 p-4 cursor-pointer transition hover:bg-muted/30"
            >
              <summary className="flex items-center justify-between font-medium">
                {item.q}
                <span className="transition group-open:rotate-180">↓</span>
              </summary>
              <p className="mt-4 text-sm text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-4xl px-4 py-20 lg:py-32">
        <div className="rounded-lg border border-accent/20 bg-gradient-to-r from-accent/10 via-accent-secondary/10 to-accent-tertiary/10 p-12 text-center">
          <h2 className="mb-4 text-3xl font-bold">Ready to transform your insurance operations?</h2>
          <p className="mb-8 text-lg text-muted-foreground">Join thousands of companies modernizing their claims and underwriting processes.</p>
          <button className="rounded-full bg-gradient-to-r from-accent to-accent-secondary px-8 py-3 font-medium text-white transition hover:shadow-lg hover:shadow-accent/25">
            Start Your Free Trial Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/20 px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:grid-cols-5 mb-8">
            <div>
              <h3 className="mb-4 font-semibold">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition">Security</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-semibold">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">About</a></li>
                <li><a href="#" className="hover:text-foreground transition">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-semibold">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition">Compliance</a></li>
              </ul>
            </div>
            <div className="sm:col-span-2 md:col-span-2">
              <h3 className="mb-4 font-semibold">Contact</h3>
              <p className="text-sm text-muted-foreground">contact@insureai.com</p>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-secondary">
                <span className="text-xs font-bold text-white">IA</span>
              </div>
              <span className="font-semibold">InsureAI</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2024 InsureAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
