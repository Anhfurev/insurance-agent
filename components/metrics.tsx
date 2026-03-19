const metrics = [
  {
    value: "95%",
    label: "faster claims processing",
    company: "Allstate",
  },
  {
    value: "60%",
    label: "reduction in manual work",
    company: "Progressive",
  },
  {
    value: "3.2M",
    label: "policies analyzed daily",
    company: "Liberty Mutual",
  },
  {
    value: "99.9%",
    label: "uptime guaranteed",
    company: "Enterprise SLA",
  },
];

export function Metrics() {
  return (
    <section className="border-y border-border bg-card/30">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-border md:grid-cols-4 md:divide-y-0">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="flex flex-col gap-2 px-6 py-10 md:px-8 md:py-12"
          >
            <span className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              {metric.value}
            </span>
            <span className="text-sm text-muted">{metric.label}</span>
            <span className="mt-2 text-xs font-medium text-muted-foreground">
              {metric.company}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
