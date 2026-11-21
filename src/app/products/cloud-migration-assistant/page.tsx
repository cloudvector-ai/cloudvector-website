import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock3,
  Database,
  FileCheck2,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Cloud Migration Assistant | CloudVector AI",
  description:
    "Get a DBA-reviewed, evidence-based Oracle-to-OCI migration assessment in under five days.",
};

const reportItems = [
  "Full database inventory — version, edition, patch level, and options in use",
  "Sizing from measured demand — 30 days of CPU, memory, I/O, and workload",
  "Licensing and BYOL position — what you own versus what the move needs",
  "Migration readiness — CPAT and Zero Downtime Migration checks per database",
  "Dependencies mapped — DB links, client applications, ETL, and reporting tools",
  "HA, DR, and backup posture — Data Guard, RMAN, recovery area, and restore points",
  "Blockers flagged — tables without keys, BasicFile LOBs, and unsupported types",
  "Target recommendation — the right OCI service and shape for each database",
];

const steps = [
  {
    title: "Discover",
    text: "Run our agentless, read-only collector on each database. It captures inventory, sizing, workload, licensing, dependencies, security, and migration readiness — 146 checks across 12 areas — in under 30 minutes per database.",
  },
  {
    title: "Analyse",
    text: "A deterministic rules engine evaluates the evidence against Oracle migration checks, including CPAT, Zero Downtime Migration readiness, and BYOL rules. OCI targets are sized from measured demand, not provisioned capacity.",
  },
  {
    title: "Report",
    text: "A senior DBA reviews the findings before delivery. You get a plain-language PDF and machine-readable summary with blockers, target, sizing, and next steps.",
  },
];

const differentiators = [
  {
    icon: LockKeyhole,
    title: "Nothing installed, nothing leaves",
    text: "You run read-only collector scripts in your environment. They collect metadata, never table data, and do not phone home.",
  },
  {
    icon: FileCheck2,
    title: "Deterministic, not guesswork",
    text: "Rules compute the analysis. AI helps write the narrative, and every finding traces back to a query result.",
  },
  {
    icon: ShieldCheck,
    title: "Reviewed by a senior DBA",
    text: "A senior Oracle DBA reviews the report before it reaches you. If something needs a closer look, we flag it.",
  },
  {
    icon: Clock3,
    title: "A report in under five days",
    text: "The collector runs in under 30 minutes per database. Get a decision-ready report without a six-week engagement.",
  },
];

const faqs = [
  {
    question: "Does the collector touch our data?",
    answer:
      "No. It runs read-only queries against the data dictionary — versions, sizes, settings, and object names — and never reads table contents. It runs under a read-only user you create and can delete after the assessment.",
  },
  {
    question: "How long does it take?",
    answer:
      "The collector runs in under 30 minutes per database. The complete assessment, including analysis, DBA review, and report, is delivered in under five days.",
  },
  {
    question: "What do you need from us to start?",
    answer:
      "A read-only database user on each database in scope and a machine that can reach the listener. We provide the scripts and instructions for your DBA.",
  },
  {
    question: "What happens after the report?",
    answer:
      "You decide. The report gives you the target, sizing, blockers, and cost inputs whether you migrate with us, another partner, or not at all. Migration execution is a separate phase.",
  },
];

export default function CloudMigrationAssistantPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(47,128,237,0.28),transparent_55%)]"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-sky-200">
              <Database size={15} /> Oracle Database <span aria-hidden="true">→</span> OCI
            </span>
            <h1 className="mt-7 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Know exactly what your Oracle migration will take — before you
              commit to it.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Start with discovery, not guesswork. In under five days, get a
              report that shows which databases can move, what will block them,
              what they may cost on OCI, and what to fix first.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact#assessment"
                className="inline-flex items-center gap-2 bg-secondary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500"
              >
                Request a pilot assessment <ArrowRight size={16} />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                How it works
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="eyebrow">A clear, evidence-based process</span>
            <h2 className="section-heading mt-5">Discover. Analyse. Report.</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Three steps, no black box. See what we collect, and how every
              conclusion traces back to evidence from your database.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <article key={step.title} className="feature-card">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-xl font-bold text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="eyebrow">Decision-ready findings</span>
            <h2 className="section-heading mt-5">What’s in the report</h2>
            <p className="mt-4 leading-7 text-slate-600">
              One assessment per database, covering the details a migration
              decision depends on.
            </p>
          </div>
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {reportItems.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                <Check
                  aria-hidden="true"
                  size={18}
                  className="mt-1 shrink-0 text-secondary"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="eyebrow">Fast, evidence-based, and transparent</span>
            <h2 className="section-heading mt-5">Why it’s different</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Get an honest, useful assessment — including the things it
              cannot determine — without waiting through a lengthy engagement.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map(({ icon: Icon, title, text }) => (
              <article key={title} className="feature-card">
                <Icon aria-hidden="true" size={25} className="text-secondary" />
                <h3 className="mt-5 text-lg font-bold text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="bg-slate-950 px-8 py-12 text-white sm:px-12 sm:py-14">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-sky-300">
                Pilot assessments now open
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Get a straight answer on your move to OCI.
              </h2>
              <p className="mt-5 leading-7 text-slate-300">
                We’re running a limited number of pilot assessments for Oracle
                teams planning a move to OCI. Get a DBA-reviewed discovery
                report and a clear view of whether the move makes sense —
                including when it doesn’t.
              </p>
              <Link
                href="/contact#assessment"
                className="mt-8 inline-flex items-center gap-2 bg-secondary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500"
              >
                Request a pilot assessment <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <span className="eyebrow">Frequently asked questions</span>
          <h2 className="section-heading mt-5">Questions</h2>
          <div className="mt-9 divide-y divide-slate-200">
            {faqs.map((faq) => (
              <article key={faq.question} className="py-6 first:pt-0">
                <h3 className="font-bold text-slate-950">{faq.question}</h3>
                <p className="mt-2 leading-7 text-slate-600">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
