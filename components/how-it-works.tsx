const steps = [
  {
    number: "01",
    title: "Connect your data",
    description:
      "Integrate your existing systems, policy databases, and customer records through our secure API or pre-built connectors.",
  },
  {
    number: "02",
    title: "Configure your workflows",
    description:
      "Set up automated workflows for claims processing, policy recommendations, and risk assessment using our visual builder.",
  },
  {
    number: "03",
    title: "Deploy and scale",
    description:
      "Go live in minutes with our managed infrastructure. Scale automatically as your business grows without any operational overhead.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-border bg-card/30 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Get started in three simple steps
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted">
            From integration to deployment, we make it easy to transform your
            insurance operations.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-12 hidden h-px w-full bg-gradient-to-r from-border to-transparent md:block" />
              )}
              <div className="relative flex flex-col items-center text-center md:items-start md:text-left">
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-sm font-mono text-accent">
                  {step.number}
                </span>
                <h3 className="mb-3 text-xl font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
