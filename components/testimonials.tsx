const testimonials = [
  {
    quote:
      "InsuranceAgent AI has transformed how we process claims. What used to take days now happens in minutes with greater accuracy.",
    author: "Sarah Chen",
    role: "VP of Operations",
    company: "Pacific Insurance Group",
  },
  {
    quote:
      "The AI-powered recommendations have increased our policy conversion rates by 40%. It's like having a team of expert underwriters working 24/7.",
    author: "Michael Torres",
    role: "Chief Digital Officer",
    company: "Midwest Mutual",
  },
  {
    quote:
      "Implementation was seamless. The platform integrated with our legacy systems in weeks, not months. The ROI was immediate.",
    author: "Emily Richardson",
    role: "CTO",
    company: "Atlantic Assurance",
  },
];

export function Testimonials() {
  return (
    <section className="border-y border-border bg-card/30 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Trusted by industry leaders
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted">
            See why top insurance companies choose InsuranceAgent AI.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="flex flex-col rounded-2xl border border-border bg-card p-6"
            >
              <blockquote className="mb-6 flex-1 text-foreground">
                "{testimonial.quote}"
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-sm font-semibold text-accent">
                  {testimonial.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-muted">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
