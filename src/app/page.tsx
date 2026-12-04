import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Database,
  TimerReset,
} from "lucide-react";

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-white">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#cbd5e1_1px,transparent_0)] [background-size:24px_24px] opacity-35" />
        <div aria-hidden="true" className="absolute right-0 top-0 h-[520px] w-[45%] bg-gradient-to-bl from-sky-100/70 to-transparent" />
        <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-24">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">
              <span className="h-2 w-2 rounded-full bg-secondary" />
              VectorMigrate is in development
            </div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[72px]">
              Modernize Oracle.
              <span className="mt-2 block text-primary">Move with confidence.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              AI-assisted discovery and migration planning for organizations moving Oracle workloads to OCI or AWS.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact#assessment" className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-primary">
                Join early access <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-4 text-sm font-semibold text-slate-800 transition hover:border-slate-950">
                Explore our approach
              </Link>
            </div>
            <div className="mt-12 grid max-w-xl grid-cols-1 gap-3 text-sm text-slate-600 sm:grid-cols-3">
              {["Oracle estate discovery", "OCI & AWS planning", "Evidence-based decisions"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Check size={15} className="text-secondary" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -inset-5 rounded-[32px] bg-gradient-to-br from-sky-100 to-slate-100 blur-sm" />
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.14)]">
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                </div>
                <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-700">Development preview</span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Migration assessment</p>
                    <h2 className="mt-2 text-xl font-bold text-slate-950">Oracle estate overview</h2>
                  </div>
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-sky-50 text-primary"><Database size={21} /></div>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[["12", "Databases"], ["248", "Dependencies"], ["8", "Blockers"]].map(([value, label]) => (
                    <div key={label} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                      <p className="text-2xl font-bold text-slate-950">{value}</p>
                      <p className="mt-1 text-[11px] text-slate-500">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-xl border border-slate-100 p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">Assessment readiness</span>
                    <span className="font-bold text-primary">68%</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-secondary to-accent" />
                  </div>
                  <div className="mt-5 space-y-3">
                    {["Discovery complete", "Dependencies mapped", "Target sizing in progress"].map((item, index) => (
                      <div key={item} className="flex items-center gap-3 text-xs text-slate-600">
                        <span className={`grid h-5 w-5 place-items-center rounded-full ${index < 2 ? "bg-emerald-50 text-emerald-600" : "bg-sky-50 text-primary"}`}>
                          {index < 2 ? <Check size={12} /> : <TimerReset size={12} />}
                        </span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="eyebrow">Why modernization gets complicated</span>
            <h2 className="section-heading mt-5">Your business is more than a database.</h2>
            <p className="mt-5 max-w-xl leading-7 text-slate-600">Dependencies, downtime, and cost are connected. We help bring the whole picture into focus before migration begins.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: <Database />, title: "Unknown dependencies", text: "Expose hidden object relationships, custom code, integrations, and migration blockers.", image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80" },
              { icon: <TimerReset />, title: "Business risk", text: "Plan around uptime requirements, data integrity, rollback windows, and operational constraints.", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80" },
              { icon: <BarChart3 />, title: "Uncertain economics", text: "Model OCI and AWS options with transparent sizing, total cost, and licensing implications.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" },
            ].map((item) => (
              <article key={item.title} className="group h-full overflow-hidden border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
                <div className="h-48 overflow-hidden">
                  <img src={item.image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="p-7">
                  <div className="mb-5 text-primary">{item.icon}</div>
                  <h3 className="text-xl font-semibold tracking-tight text-slate-950">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">A complete path forward</span>
              <h2 className="section-heading mt-5">One modernization partner. Every critical stage.</h2>
            </div>
            <Link href="/services" className="inline-flex items-center gap-2 text-sm font-bold text-primary">
              View all services <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              ["01", "Oracle discovery", "Create a complete inventory of schemas, workloads, dependencies, and migration constraints."],
              ["02", "Migration planning", "Build a sequenced, validated roadmap aligned with risk, downtime, and business priorities."],
              ["03", "OCI & AWS execution", "Plan the right target cloud using workload, cost, risk, and operational requirements."],
              ["04", "Architecture modernization", "Improve resilience, scale, performance, and operational efficiency."],
              ["05", "AI migration agents", "Automate analysis and repeatable work to accelerate delivery and reduce manual effort."],
              ["06", "Assessment reporting", "Give technology and executive teams clear findings, forecasts, and next actions."],
            ].map(([number, title, text]) => (
              <article key={title} className="feature-card h-full">
                <span className="text-xs font-extrabold tracking-[0.18em] text-secondary">{number}</span>
                <h3 className="mt-5 text-xl font-bold text-slate-950">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative overflow-hidden bg-slate-950 px-8 py-12 text-white md:px-14 md:py-16">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgba(47,128,237,0.25),transparent_55%)]" />
            <div className="relative max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-sky-300">
                <Bot size={16} /> VectorMigrate™
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">A clearer view of your migration.</h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-blue-100">
                Explore a development preview of discovery, scoring, forecasting, and planning for Oracle migrations.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/products" className="rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-primary transition hover:-translate-y-0.5">Explore VectorMigrate</Link>
                <Link href="/contact" className="rounded-xl border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">Join early access</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}