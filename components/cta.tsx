import Link from "next/link";

export function CTA() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 text-center md:p-16">
          {/* Background gradient */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[300px] w-[600px] rounded-full bg-accent/20 blur-[100px] opacity-50" />
          </div>

          <div className="relative z-10">
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
              Ready to transform your insurance operations?
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-lg text-muted">
              Join hundreds of insurance companies already using InsuranceAgent
              AI to automate workflows and deliver better customer experiences.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="#pricing"
                className="flex h-12 items-center gap-2 rounded-full bg-foreground px-8 text-base font-medium text-background transition-all hover:bg-foreground/90"
              >
                Start free trial
              </Link>
              <Link
                href="#"
                className="flex h-12 items-center gap-2 rounded-full border border-border px-8 text-base font-medium text-foreground transition-all hover:bg-card"
              >
                Talk to sales
              </Link>
            </div>

            <p className="mt-6 text-sm text-muted">
              No credit card required. 14-day free trial.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
