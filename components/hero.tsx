import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24">
      {/* Animated background grid */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#171717_1px,transparent_1px),linear-gradient(to_bottom,#171717_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-accent/20 blur-[120px] animate-pulse-glow" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-2 text-sm backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-muted">Now with GPT-4 powered analysis</span>
        </div>

        {/* Heading */}
        <h1 className="mb-6 text-4xl font-semibold leading-tight tracking-tight text-foreground text-balance sm:text-5xl md:text-6xl lg:text-7xl">
          The intelligent platform for
          <span className="bg-gradient-to-r from-accent to-cyan-400 bg-clip-text text-transparent">
            {" "}
            insurance automation
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mb-10 max-w-2xl text-lg text-muted text-balance sm:text-xl">
          Automate claims processing, generate personalized policy
          recommendations, and streamline your entire insurance workflow with
          AI-powered intelligence.
        </p>

        {/* CTAs */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="#pricing"
            className="group flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-base font-medium text-background transition-all hover:bg-foreground/90"
          >
            Start building
            <svg
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
          <Link
            href="#how-it-works"
            className="flex h-12 items-center gap-2 rounded-full border border-border px-6 text-base font-medium text-foreground transition-all hover:bg-card"
          >
            See how it works
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>

      {/* Trusted by logos */}
      <div className="relative z-10 mt-24 w-full max-w-4xl">
        <p className="mb-8 text-center text-sm text-muted-foreground">
          Trusted by leading insurance companies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60 grayscale">
          {["Allstate", "Progressive", "Liberty", "Nationwide", "State Farm"].map(
            (company) => (
              <span
                key={company}
                className="text-lg font-semibold tracking-tight text-foreground"
              >
                {company}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
