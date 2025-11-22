import { useEffect, useState } from "react";

const CheckIcon = ({ className = "" }) => (
  <svg
    className={className}
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 10.5 8.5 15 16 6" />
  </svg>
);

const NavBar = () => (
  <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
      <a href="#product" className="text-xl font-semibold text-slate-900">
        Vesper
      </a>
      <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
        <a href="#product" className="transition hover:text-slate-900">
          Product
        </a>
        <a href="#pricing" className="transition hover:text-slate-900">
          Pricing
        </a>
        <a href="#for-candidates" className="transition hover:text-slate-900">
          For Candidates
        </a>
        <a href="#contact" className="transition hover:text-slate-900">
          Contact
        </a>
      </nav>
      <a
        href="#contact"
        className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        Book a demo
      </a>
    </div>
    <div className="flex items-center gap-4 border-t border-slate-100 px-6 py-3 text-sm font-medium text-slate-700 md:hidden">
      <a href="#product" className="transition hover:text-slate-900">
        Product
      </a>
      <a href="#pricing" className="transition hover:text-slate-900">
        Pricing
      </a>
      <a href="#for-candidates" className="transition hover:text-slate-900">
        Candidates
      </a>
      <a href="#contact" className="transition hover:text-slate-900">
        Contact
      </a>
    </div>
  </header>
);

const DashboardMock = () => {
  const steps = [
    { label: "Dashboard", accent: "Generate interview plan" },
    { label: "Interview plan", accent: "Structured stages" },
    { label: "Scoring", accent: "Live ratings" },
    { label: "Candidate emails", accent: "Automatic updates" },
  ];
  const [activeStep, setActiveStep] = useState(0);
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    const interval = setInterval(
      () => setActiveStep((prev) => (prev + 1) % steps.length),
      4200
    );
    return () => clearInterval(interval);
  }, [steps.length]);

  useEffect(() => {
    setFadeIn(false);
    const timeout = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timeout);
  }, [activeStep]);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-sky-50" />
      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Workflow
          </p>
          <h3 className="mt-1 text-lg font-semibold text-slate-900">
            Vesper interview autopilot
          </h3>
        </div>
        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
          Live
        </span>
      </div>
      <div
        className={`relative mt-6 rounded-xl border border-slate-100 bg-white/80 p-4 shadow-sm transition-all duration-500 ${
          fadeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        {activeStep === 0 && (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Senior Backend Engineer
                </p>
                <p className="text-xs text-slate-500">
                  Scaling APIs, PostgreSQL, Go / Node.js
                </p>
              </div>
              <button className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                Generate interview plan
              </button>
            </div>
            <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-sm text-slate-700">
              Vesper reads the JD, suggests stages, and drafts rubrics in seconds
              so hiring teams can start interviewing faster.
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs font-medium text-slate-600">
              <div className="rounded-lg border border-slate-100 bg-white p-3 shadow-sm">
                <p className="text-slate-900">JD insights</p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Bias check, skill mapping, effort estimate
                </p>
              </div>
              <div className="rounded-lg border border-slate-100 bg-white p-3 shadow-sm">
                <p className="text-slate-900">Calibration</p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Role seniority matched to question difficulty
                </p>
              </div>
            </div>
          </div>
        )}
        {activeStep === 1 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-900">
                Interview plan created
              </p>
              <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                Structured
              </span>
            </div>
            <div className="space-y-2">
              {[
                "Stage 1 - Screening questions",
                "Stage 2 - Technical coding round",
                "Stage 3 - System design / case study",
                "Stage 4 - Final HR / culture interview",
              ].map((stage) => (
                <div
                  key={stage}
                  className="flex items-center justify-between rounded-lg border border-slate-100 bg-white p-3 text-sm text-slate-700 shadow-sm"
                >
                  <span>{stage}</span>
                  <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[11px] font-semibold text-white">
                    Ready
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeStep === 2 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-900">
                Stage scoring in progress
              </p>
              <span className="text-xs font-semibold text-emerald-600">
                Live sync
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                { stage: "Screening", score: "4.5 / 5", note: "Clear, concise" },
                { stage: "Coding", score: "Pass", note: "Optimized solution" },
                { stage: "Design", score: "4.2 / 5", note: "Strong tradeoffs" },
                { stage: "HR / Culture", score: "Pass", note: "Team-minded" },
              ].map((item) => (
                <div
                  key={item.stage}
                  className="rounded-lg border border-slate-100 bg-white p-3 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-slate-900">{item.stage}</p>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {item.score}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeStep === 3 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-900">
                Candidate status emails
              </p>
              <span className="text-xs font-semibold text-slate-500">
                Auto-sent
              </span>
            </div>
            <div className="space-y-2 text-sm">
              {[
                {
                  subject: "You're moving forward at Northwind Labs",
                  status: "Advancing to final",
                },
                {
                  subject: "Update on your application with Northwind Labs",
                  status: "Thanks, not a fit right now",
                },
                {
                  subject: "Next steps: Portfolio walkthrough",
                  status: "Scheduled - Tomorrow 2 PM",
                },
              ].map((mail) => (
                <div
                  key={mail.subject}
                  className="rounded-lg border border-slate-100 bg-white p-3 shadow-sm"
                >
                  <p className="font-semibold text-slate-900">{mail.subject}</p>
                  <p className="text-xs text-slate-500">{mail.status}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="relative mt-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {steps.map((step, idx) => (
            <span
              key={step.label}
              className={`h-2 w-8 rounded-full transition-all duration-300 ${
                idx === activeStep ? "bg-slate-900" : "bg-slate-200"
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
          <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] text-white">
            {steps[activeStep].label}
          </span>
          <span>{steps[activeStep].accent}</span>
        </div>
      </div>
    </div>
  );
};

const PricingCard = ({
  title,
  price,
  cycle,
  description,
  features,
  cta,
  popular,
}) => (
  <div
    className={`relative flex flex-col rounded-2xl border bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
      popular
        ? "border-indigo-500/60 ring-1 ring-indigo-100"
        : "border-slate-100"
    }`}
  >
    {popular && (
      <span className="absolute right-6 top-6 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
        Most popular
      </span>
    )}
    <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
    <p className="mt-2 text-sm text-slate-600">{description}</p>
    <div className="mt-6 flex items-end gap-2">
      <span className="text-4xl font-bold text-slate-900">${price}</span>
      <span className="text-sm font-medium text-slate-500">
        /month{" "}
        {cycle === "annual" && (
          <span className="ml-1 text-xs text-indigo-600">(billed annually)</span>
        )}
      </span>
    </div>
    <div className="mt-6 space-y-3 text-sm text-slate-700">
      {features.map((feature) => (
        <div key={feature} className="flex items-start gap-3">
          <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckIcon className="h-3 w-3" />
          </span>
          <p>{feature}</p>
        </div>
      ))}
    </div>
    <button
      className={`mt-8 inline-flex items-center justify-center rounded-full px-4 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
        popular
          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 focus-visible:outline-indigo-600"
          : "bg-slate-900 text-white shadow hover:bg-slate-800 focus-visible:outline-slate-900"
      }`}
    >
      {cta}
    </button>
  </div>
);

const CandidatePortalMock = () => (
  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-xl">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),transparent_45%)]" />
    <div className="relative rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold">Candidate Portal</p>
          <p className="text-xs text-slate-200">Northwind Labs - Product Ops</p>
        </div>
        <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-semibold text-emerald-100">
          Transparent
        </span>
      </div>
      <div className="mt-4 grid grid-cols-5 gap-2 text-[11px] font-medium text-slate-100">
        {[
          { label: "Invited", status: "done" },
          { label: "Screening", status: "done" },
          { label: "Technical", status: "active" },
          { label: "Final", status: "pending" },
          { label: "Decision", status: "pending" },
        ].map((item) => (
          <div
            key={item.label}
            className={`rounded-lg border border-white/10 px-2 py-3 text-center shadow-sm ${
              item.status === "active"
                ? "bg-white/15 ring-1 ring-emerald-300/30"
                : item.status === "done"
                ? "bg-white/10"
                : "bg-white/5"
            }`}
          >
            <p>{item.label}</p>
            <p className="mt-1 text-[10px] text-slate-200">
              {item.status === "active"
                ? "Today - 2:00 PM"
                : item.status === "done"
                ? "Completed"
                : "Queued"}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3">
        <p className="text-sm font-semibold">Practice questions</p>
        <ul className="mt-2 space-y-2 text-xs text-slate-100">
          <li className="flex items-start gap-2">
            <span className="mt-0.5 h-2 w-2 rounded-full bg-emerald-400" />
            Behavioral: "Tell us about a time you unblocked a team."
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5 h-2 w-2 rounded-full bg-sky-300" />
            Coding: "Implement rate limiting with Redis in Go."
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5 h-2 w-2 rounded-full bg-amber-300" />
            Design: "API versioning for a multi-tenant product."
          </li>
        </ul>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
        <div>
          <p className="text-sm font-semibold">Next interview</p>
          <p className="text-xs text-slate-200">Join with integrated IDE</p>
        </div>
        <button className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
          Join interview
        </button>
      </div>
    </div>
  </div>
);

const Footer = () => (
  <footer
    id="contact"
    className="border-t border-slate-200 bg-slate-950 text-slate-200"
  >
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-lg font-semibold text-white">Vesper</p>
        <p className="mt-2 text-sm text-slate-300">
          AI-powered interviews from job description to decision.
        </p>
      </div>
      <div className="flex flex-col gap-2 text-sm text-slate-300 md:items-end">
        <a
          href="mailto:ko.k.aung.dev@gmail.com"
          className="font-semibold text-white transition hover:text-indigo-200"
        >
          ko.k.aung.dev@gmail.com
        </a>
        <div className="flex gap-4">
          <a href="#" className="transition hover:text-white">
            Privacy Policy
          </a>
          <a href="#" className="transition hover:text-white">
            Terms of Service
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [billingCycle, setBillingCycle] = useState("annual");

  return (
    <div className="min-h-screen bg-white text-slate-900 scroll-smooth">
      <NavBar />
      <main>
        <section
          id="product"
          className="relative overflow-hidden border-b border-slate-100"
        >
          <div className="pointer-events-none absolute inset-x-0 -top-32 h-64 -z-10 bg-gradient-to-b from-indigo-100/60 via-white to-white blur-3xl" />
          <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-16 md:grid-cols-2">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                <span>From job description to hiring decision</span>
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                  Vesper automates job interviews from job description to hiring
                  decision.
                </h1>
                <p className="text-lg text-slate-600">
                  Vesper ingests any JD, generates a multi-stage interview plan,
                  scores candidates in real time, and keeps everyone informed
                  with automatic status updates.
                </p>
              </div>
              <div className="grid gap-3 text-sm text-slate-700">
                {[
                  "AI-generated interview plans from any job description",
                  "Integrated coding IDE and behavioral questions",
                  "Stage-by-stage scoring and structured feedback",
                  "Automatic candidate notifications (offer or rejection)",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-white shadow-sm">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200 transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Start a free trial
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Book a demo
                </a>
              </div>
            </div>
            <DashboardMock />
          </div>
        </section>

        <section id="pricing" className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Pricing
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  Simple, transparent pricing for every hiring team.
                </h2>
                <p className="mt-2 text-slate-600">
                  Switch between monthly and annual billing anytime.
                </p>
              </div>
              <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-3 py-2 shadow-sm">
                <span
                  className={`rounded-full px-2 py-1 text-sm font-semibold transition ${
                    billingCycle === "monthly"
                      ? "bg-slate-900 text-white"
                      : "text-slate-500"
                  }`}
                >
                  Monthly
                </span>
                <button
                  onClick={() =>
                    setBillingCycle((prev) =>
                      prev === "monthly" ? "annual" : "monthly"
                    )
                  }
                  className={`relative h-8 w-14 rounded-full px-1 transition ${
                    billingCycle === "annual"
                      ? "bg-indigo-500/80 shadow-inner"
                      : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow-lg transition ${
                      billingCycle === "annual" ? "left-7" : "left-1"
                    }`}
                  />
                </button>
                <span
                  className={`rounded-full px-2 py-1 text-sm font-semibold transition ${
                    billingCycle === "annual"
                      ? "bg-indigo-50 text-indigo-800"
                      : "text-slate-500"
                  }`}
                >
                  Annually <span className="text-indigo-600">(Save 20%)</span>
                </span>
              </div>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <PricingCard
                title="Start Up"
                price={billingCycle === "monthly" ? 100 : 75}
                cycle={billingCycle}
                description="For nimble teams that want structure without slowing down."
                features={[
                  "Up to 20 active job postings",
                  "Unlimited interview plans",
                  "Basic analytics",
                  "Email support",
                ]}
                cta="Start trial"
              />
              <PricingCard
                title="Enterprise"
                price={billingCycle === "monthly" ? 399 : 350}
                cycle={billingCycle}
                description="For scaled hiring teams that need deep controls and support."
                features={[
                  "Unlimited job postings",
                  "Advanced analytics & reporting",
                  "Custom scoring rubrics",
                  "Dedicated success manager",
                  "SSO & security reviews",
                ]}
                cta="Talk to sales"
                popular
              />
            </div>
          </div>
        </section>

        <section
          id="for-candidates"
          className="bg-white px-6 pb-20 pt-16 md:pt-20"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="md:order-2">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                For candidates
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                What candidates see with Vesper
              </h2>
              <p className="mt-3 text-slate-600">
                Candidates get clarity before each stage, prep materials tied to
                the JD, and timely updates so they never feel left in the dark.
              </p>
              <div className="mt-6 space-y-3 text-sm text-slate-700">
                {[
                  "Receive a clear outline of stages before the interview",
                  "Practice with similar questions generated from the same job description",
                  "Join coding sessions with an integrated online IDE",
                  "Get timely status updates and closure - no more guessing",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:order-1">
              <CandidatePortalMock />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
