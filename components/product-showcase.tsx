export function ProductShowcase() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Powerful dashboard. Simple interface.
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted">
            Everything you need to manage insurance operations in one intuitive
            platform.
          </p>
        </div>

        {/* Mock Dashboard UI */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          {/* Window chrome */}
          <div className="flex items-center gap-2 border-b border-border bg-card px-4 py-3">
            <div className="flex gap-1.5">
              <div className="h-3 w-3 rounded-full bg-red-500/80" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <div className="h-3 w-3 rounded-full bg-green-500/80" />
            </div>
            <div className="ml-4 flex-1">
              <div className="mx-auto max-w-xs rounded-md bg-background px-3 py-1.5 text-center text-xs text-muted">
                app.insuranceagent.ai/dashboard
              </div>
            </div>
          </div>

          {/* Dashboard content */}
          <div className="grid md:grid-cols-4">
            {/* Sidebar */}
            <div className="hidden border-r border-border bg-background/50 p-4 md:block">
              <div className="mb-6 flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-accent" />
                <span className="font-semibold text-foreground">
                  Dashboard
                </span>
              </div>
              <nav className="space-y-1">
                {["Overview", "Claims", "Policies", "Analytics", "Settings"].map(
                  (item, index) => (
                    <div
                      key={item}
                      className={`rounded-lg px-3 py-2 text-sm ${
                        index === 0
                          ? "bg-accent/10 text-accent"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      {item}
                    </div>
                  )
                )}
              </nav>
            </div>

            {/* Main content */}
            <div className="col-span-3 p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Overview
                  </h3>
                  <p className="text-sm text-muted">
                    Welcome back, here's what's happening today.
                  </p>
                </div>
                <div className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground">
                  + New Claim
                </div>
              </div>

              {/* Stats grid */}
              <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                {[
                  { label: "Active Claims", value: "2,847", change: "+12%" },
                  { label: "Policies", value: "18,392", change: "+8%" },
                  { label: "Processing", value: "94.2%", change: "+2.1%" },
                  { label: "Revenue", value: "$4.2M", change: "+18%" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-border bg-background p-4"
                  >
                    <p className="text-xs text-muted">{stat.label}</p>
                    <p className="text-2xl font-semibold text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-xs text-emerald-500">{stat.change}</p>
                  </div>
                ))}
              </div>

              {/* Chart placeholder */}
              <div className="rounded-xl border border-border bg-background p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Claims Processing
                  </span>
                  <span className="text-xs text-muted">Last 30 days</span>
                </div>
                <div className="flex h-32 items-end gap-2">
                  {[40, 65, 45, 80, 55, 70, 90, 60, 75, 85, 70, 95].map(
                    (height, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-accent/20 transition-colors hover:bg-accent/40"
                        style={{ height: `${height}%` }}
                      />
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
