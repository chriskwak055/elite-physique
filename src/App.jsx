import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  PlayCircle,
  BarChart3,
  User,
  Quote,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";

const modules = [
  {
    id: 1,
    title: "Foundation",
    subtitle: "Fix the leaks and install structure",
    lessons: [
      {
        id: "1-1",
        title: "Start Here",
        duration: "8 min",
        outcome:
          "Understand exactly how to move through the programme without overwhelm.",
        content: {
          teaching:
            "This system works because it removes randomness. Your first job is not to do more. It is to create clean execution. The goal of this phase is to establish baselines, simplify your decisions, and give your training a structure your body can actually respond to.",
          actions: [
            "Complete your physique audit and upload your starting metrics.",
            "Choose your weekly training days and lock them into your calendar.",
            "Set your protein target and daily step baseline.",
          ],
          takeaway:
            "Clarity creates compliance. Compliance creates results.",
        },
      },
      {
        id: "1-2",
        title: "Physique Audit",
        duration: "12 min",
        outcome: "Identify your true bottlenecks before changing anything.",
        content: {
          teaching:
            "Most people misdiagnose their plateau. They think they need more intensity, more volume, or a new plan. In reality, they usually need better measurement. This lesson shows you what to assess so your next 12 weeks are built on evidence, not emotion.",
          actions: [
            "Capture front, side, and back progress photos.",
            "Record bodyweight, waist measurement, and 3 key lifts.",
            "Mark your strongest and weakest body parts.",
          ],
          takeaway:
            "You cannot improve what you have not defined.",
        },
      },
      {
        id: "1-3",
        title: "Progressive Overload",
        duration: "10 min",
        outcome:
          "Learn how to make your workouts produce muscle instead of just fatigue.",
        content: {
          teaching:
            "Muscle growth is not driven by effort alone. It is driven by progressive demand. If the stimulus stays the same, your body stays the same. This lesson teaches the simplest, most sustainable way to progress load, reps, or execution quality week to week.",
          actions: [
            "Pick one progression target for each major lift.",
            "Track every working set for the next 2 weeks.",
            "Increase either reps, load, or control before adding complexity.",
          ],
          takeaway:
            "If you are not progressing, you are rehearsing — not growing.",
        },
      },
    ],
  },
  {
    id: 2,
    title: "Growth",
    subtitle: "Build visible size, density, and proportion",
    lessons: [
      {
        id: "2-1",
        title: "Aesthetic Muscle Priorities",
        duration: "9 min",
        outcome:
          "Train for a physique that looks different, not just heavier.",
        content: {
          teaching:
            "Aesthetic physiques are built through visual priorities: shoulder cap, upper chest, lat width, arm density, and a controlled waistline. This lesson helps you stop treating every muscle group equally and start training for shape, silhouette, and proportion.",
          actions: [
            "Highlight 2 visual priority muscle groups.",
            "Add 1 extra weekly slot or set allocation to each priority area.",
            "Reduce junk volume that does not improve your look.",
          ],
          takeaway:
            "A great physique is not random growth. It is intelligent emphasis.",
        },
      },
      {
        id: "2-2",
        title: "Nutrition for Growth",
        duration: "11 min",
        outcome:
          "Create a nutrition structure that supports muscle without unnecessary fat gain.",
        content: {
          teaching:
            "You do not need a perfect meal plan. You need a repeatable intake pattern. This lesson teaches how to create a high-protein structure, control meal quality, and manage calorie intake with enough precision to drive visible growth.",
          actions: [
            "Set your calorie target range.",
            "Build a 3-meal or 4-meal default day.",
            "Track adherence instead of chasing perfection.",
          ],
          takeaway:
            "Good nutrition is simple, repeated, and difficult to mess up.",
        },
      },
      {
        id: "2-3",
        title: "Execution Under Real Life",
        duration: "7 min",
        outcome:
          "Maintain results even when motivation drops or life gets busy.",
        content: {
          teaching:
            "Most physiques are lost in ordinary weeks, not extreme situations. This lesson gives you fallback standards, minimum effective execution, and a weekly reset process so the programme survives real life.",
          actions: [
            "Define your non-negotiables for training, nutrition, and sleep.",
            "Create your minimum viable week plan.",
            "Set a Sunday reset block for review and planning.",
          ],
          takeaway:
            "Consistency is not perfection. It is recovery speed.",
        },
      },
    ],
  },
  {
    id: 3,
    title: "Refinement",
    subtitle: "Reveal the physique and sharpen the result",
    lessons: [
      {
        id: "3-1",
        title: "Fat Loss Without Losing Size",
        duration: "10 min",
        outcome:
          "Tighten your physique while preserving the muscle you built.",
        content: {
          teaching:
            "The purpose of a refinement phase is not to chase exhaustion. It is to reveal the work you have already done. This lesson shows how to introduce a controlled deficit, maintain training quality, and use conditioning strategically.",
          actions: [
            "Reduce calories conservatively.",
            "Keep performance markers for key lifts visible.",
            "Add 2-3 conditioning sessions with recovery in mind.",
          ],
          takeaway:
            "Refinement is controlled subtraction, not self-destruction.",
        },
      },
      {
        id: "3-2",
        title: "Final Physique Review",
        duration: "8 min",
        outcome: "Measure the transformation and decide what comes next.",
        content: {
          teaching:
            "The programme does not end with content completion. It ends with evidence. This lesson helps you compare baseline and final metrics, identify what changed most, and decide whether your next move is growth, maintenance, or a deeper coaching path.",
          actions: [
            "Retake progress photos and measurements.",
            "Compare strength, compliance, and visual change.",
            "Choose your next pathway based on data, not emotion.",
          ],
          takeaway:
            "Your next level starts with an honest review of this one.",
        },
      },
    ],
  },
];

const caseStudies = [
  {
    name: "Jordan, 29",
    result:
      "Dropped 5.2kg while adding visible shoulder and upper chest size.",
    quote:
      "I had trained for years, but this was the first time everything felt structured. I stopped guessing and started progressing.",
  },
  {
    name: "Marcus, 34",
    result:
      "Went from inconsistent training to 11 straight weeks of compliance.",
    quote:
      "What changed everything was how simple the system felt. I always knew what mattered next.",
  },
  {
    name: "Ethan, 26",
    result:
      "Added 17.5kg to his incline press and visibly tightened his waistline.",
    quote:
      "This felt more like a premium coaching system than a course. Clean, focused, and hard to fall off.",
  },
];

const faqs = [
  {
    q: "Is this for beginners?",
    a: "This is designed primarily for lifters who already train but are not seeing the physique result they want. A motivated beginner could still follow it, but the positioning is intermediate.",
  },
  {
    q: "Do I need a full gym?",
    a: "A commercial gym is ideal. The programme relies on structured resistance training and progression tracking.",
  },
  {
    q: "How much time do I need each week?",
    a: "Most users will train 4–5 days per week with a simple weekly planning rhythm. The programme is designed to reduce wasted effort, not add complexity.",
  },
];

const navMarketing = [
  { label: "Home", page: "landing" },
  { label: "Programme", page: "product" },
  { label: "About", page: "about" },
  { label: "Results", page: "case-studies" },
];

const dashboardCards = [
  {
    title: "Start Here",
    description: "Begin with the orientation and lock in your baseline.",
    icon: PlayCircle,
    action: "Go to Module 1",
  },
  {
    title: "Progress Tracker",
    description:
      "Update your weekly compliance and transformation markers.",
    icon: BarChart3,
    action: "Open Tracker",
  },
  {
    title: "Accountability",
    description: "Review your weekly score and reset your plan.",
    icon: CheckCircle2,
    action: "Run Check-In",
  },
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Shell({ children, currentPage, setCurrentPage, purchased }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-white selection:text-neutral-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="sticky top-0 z-40 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between">
            <button
              onClick={() => setCurrentPage(purchased ? "dashboard" : "landing")}
              className="flex items-center gap-3 text-left"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-sm font-semibold">
                EP
              </div>
              <div>
                <div className="text-sm font-semibold tracking-wide">Elite Physique</div>
                <div className="text-xs text-white/45">
                  Structured transformation system
                </div>
              </div>
            </button>

            <nav className="hidden items-center gap-8 md:flex">
              {(purchased
                ? [
                    { label: "Dashboard", page: "dashboard" },
                    { label: "Modules", page: "course" },
                    { label: "Tracker", page: "tracker" },
                  ]
                : navMarketing
              ).map((item) => (
                <button
                  key={item.page}
                  onClick={() => setCurrentPage(item.page)}
                  className={cn(
                    "text-sm transition",
                    currentPage === item.page
                      ? "text-white"
                      : "text-white/60 hover:text-white"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="hidden md:block">
              {purchased ? (
                <button
                  onClick={() => setCurrentPage("dashboard")}
                  className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-neutral-950 transition hover:opacity-90"
                >
                  Open Programme
                </button>
              ) : (
                <button
                  onClick={() => setCurrentPage("product")}
                  className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-neutral-950 transition hover:opacity-90"
                >
                  View Programme
                </button>
              )}
            </div>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 md:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden border-t border-white/10 md:hidden"
              >
                <div className="space-y-2 py-4">
                  {(purchased
                    ? [
                        { label: "Dashboard", page: "dashboard" },
                        { label: "Modules", page: "course" },
                        { label: "Tracker", page: "tracker" },
                      ]
                    : navMarketing
                  ).map((item) => (
                    <button
                      key={item.page}
                      onClick={() => {
                        setCurrentPage(item.page);
                        setMenuOpen(false);
                      }}
                      className="block w-full rounded-2xl px-3 py-3 text-left text-sm text-white/75 transition hover:bg-white/5 hover:text-white"
                    >
                      {item.label}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      setCurrentPage(purchased ? "dashboard" : "product");
                      setMenuOpen(false);
                    }}
                    className="mt-2 w-full rounded-2xl bg-white px-3 py-3 text-sm font-semibold text-neutral-950"
                  >
                    {purchased ? "Open Programme" : "View Programme"}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </div>

      <main>{children}</main>

      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm text-white/45 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
          <div>Elite Physique — premium transformation platform.</div>
          <div className="flex items-center gap-6">
            <button onClick={() => setCurrentPage("about")} className="hover:text-white">
              About
            </button>
            <button onClick={() => setCurrentPage("case-studies")} className="hover:text-white">
              Results
            </button>
            {!purchased && (
              <button onClick={() => setCurrentPage("product")} className="hover:text-white">
                Programme
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}

function Section({ children, className = "" }) {
  return (
    <section className={cn("mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </section>
  );
}

function LandingPage({ setCurrentPage }) {
  return (
    <>
      <Section className="py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
              <ShieldCheck size={14} /> Premium 12-week transformation system
            </div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
              Build a physique that looks like you actually train.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
              A calm, structured system for intermediate lifters who are done with random effort and ready for visible change.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => setCurrentPage("product")}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:opacity-90"
              >
                View Programme <ArrowRight size={16} />
              </button>
              <button
                onClick={() => setCurrentPage("case-studies")}
                className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                See Results
              </button>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] p-6 sm:p-8">
            <div className="space-y-6">
              <div>
                <div className="text-sm text-white/45">
                  The system is built to remove
                </div>
                <div className="mt-2 text-2xl font-medium">
                  randomness, confusion, and stalled progress.
                </div>
              </div>
              <div className="grid gap-3">
                {[
                  "Clear weekly training structure",
                  "Progressive overload built in",
                  "Nutrition simplified for compliance",
                  "Aesthetic-focused muscle priorities",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/75"
                  >
                    <CheckCircle2 size={16} className="text-white" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section className="py-8 sm:py-12">
        <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:grid-cols-3 sm:p-8">
          {[
            ["The problem", "You train regularly, but your body hasn’t changed."],
            [
              "The reason",
              "Your effort is not being directed through a system that compounds.",
            ],
            [
              "The shift",
              "This programme turns effort into visible, repeatable progress.",
            ],
          ].map(([title, copy]) => (
            <div key={title}>
              <div className="text-sm font-medium text-white">{title}</div>
              <p className="mt-2 text-sm leading-7 text-white/60">{copy}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="py-10 sm:py-16">
        <div className="max-w-3xl">
          <div className="text-sm uppercase tracking-[0.2em] text-white/40">
            The solution
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            A 3-phase system designed to feel simple while driving premium-level results.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["01", "Foundation", "Fix the leaks, establish baselines, and install structure."],
            ["02", "Growth", "Build visible size, density, and aesthetic proportion."],
            ["03", "Refinement", "Reveal the physique and sharpen the final result."],
          ].map(([n, title, copy]) => (
            <div key={title} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
              <div className="text-sm text-white/35">{n}</div>
              <div className="mt-6 text-2xl font-medium">{title}</div>
              <p className="mt-3 text-sm leading-7 text-white/60">{copy}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="py-10 sm:py-16">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="max-w-2xl">
            <div className="text-sm uppercase tracking-[0.2em] text-white/40">
              Proof
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              A system people stick to because it is clear.
            </h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {caseStudies.map((item) => (
              <div key={item.name} className="rounded-[1.75rem] border border-white/10 bg-black/20 p-5">
                <div className="text-sm font-medium text-white">{item.name}</div>
                <p className="mt-3 text-sm leading-7 text-white/60">{item.result}</p>
                <p className="mt-4 text-sm leading-7 text-white/75">“{item.quote}”</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="py-12 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="text-3xl font-semibold tracking-tight">
              Ready to stop training hard and start progressing properly?
            </div>
            <p className="mt-3 text-sm leading-7 text-white/60">
              The programme is structured, premium, and intentionally simple to follow.
            </p>
          </div>
          <button
            onClick={() => setCurrentPage("product")}
            className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950"
          >
            Explore the Programme <ArrowRight size={16} />
          </button>
        </div>
      </Section>
    </>
  );
}

function ProductPage({ setCurrentPage }) {
  return (
    <>
      <Section className="py-16 sm:py-20">
        <div className="max-w-4xl">
          <div className="text-sm uppercase tracking-[0.2em] text-white/40">
            Programme
          </div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            The Elite Aesthetic Physique System™
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/65">
            A 12-week transformation programme for intermediate lifters who train consistently but still do not look the way they should.
          </p>
        </div>
      </Section>

      <Section className="pb-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            [
              "Core outcome",
              "A leaner, more aesthetic physique with visible structure and measurable progress.",
            ],
            [
              "Best for",
              "Men who already train 3–5 times per week and are done with guesswork.",
            ],
            [
              "Delivery",
              "Premium hybrid programme with structured lessons, tools, and guided progression.",
            ],
          ].map(([title, copy]) => (
            <div key={title} className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
              <div className="text-sm font-medium text-white">{title}</div>
              <p className="mt-3 text-sm leading-7 text-white/60">{copy}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_.8fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">What you get</h2>
            <div className="mt-6 space-y-4">
              {[
                "12-week phase-based programme structure",
                "Lesson-by-lesson guidance with one clear outcome per lesson",
                "Physique audit, trackers, check-in tools, and weekly planning sheets",
                "Aesthetic-focused training priorities and progression system",
                "Simple nutrition structure designed for real compliance",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm leading-7 text-white/70"
                >
                  <CheckCircle2 size={16} className="mt-1 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <div className="text-sm text-white/45">Investment</div>
            <div className="mt-2 text-4xl font-semibold">$397</div>
            <p className="mt-3 text-sm leading-7 text-white/60">
              Positioned as a premium transformation system — structured enough to replace guesswork, simple enough to actually use.
            </p>
            <button
              onClick={() => setCurrentPage("checkout")}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950"
            >
              Continue to Checkout <ArrowRight size={16} />
            </button>
            <div className="mt-4 flex items-center gap-2 text-xs text-white/45">
              <Lock size={14} /> Secure checkout. Immediate access.
            </div>
          </div>
        </div>
      </Section>

      <Section className="py-10 sm:py-14">
        <h2 className="text-2xl font-semibold tracking-tight">
          How the programme progresses
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {modules.map((module) => (
            <div key={module.id} className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
              <div className="text-sm text-white/40">Phase {module.id}</div>
              <div className="mt-4 text-2xl font-medium">{module.title}</div>
              <p className="mt-3 text-sm leading-7 text-white/60">{module.subtitle}</p>
              <div className="mt-6 text-sm text-white/50">
                {module.lessons.length} lessons
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="py-10 sm:py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Frequently asked</h2>
        <div className="mt-6 space-y-3">
          {faqs.map((item) => (
            <div key={item.q} className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
              <div className="text-sm font-medium text-white">{item.q}</div>
              <p className="mt-2 text-sm leading-7 text-white/60">{item.a}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="py-12 sm:py-18">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 text-center">
          <div className="text-3xl font-semibold tracking-tight">
            The next step is simple.
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/60">
            Join the programme, enter through the Start Here flow, and begin with the first phase immediately.
          </p>
          <button
            onClick={() => setCurrentPage("checkout")}
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950"
          >
            Go to Checkout <ArrowRight size={16} />
          </button>
        </div>
      </Section>
    </>
  );
}

function CheckoutPage({ setPurchased, setCurrentPage }) {
  return (
    <Section className="py-16 sm:py-24">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_.9fr]">
        <div>
          <div className="text-sm uppercase tracking-[0.2em] text-white/40">
            Checkout
          </div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            Complete your transformation.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/60">
            Immediate access to the full programme, tools, and post-purchase dashboard.
          </p>
          <div className="mt-8 space-y-4">
            {[
              "12-week guided programme",
              "Start Here onboarding path",
              "Trackers, worksheets, and weekly check-in system",
              "Simple member experience with clean progression",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-white/75">
                <CheckCircle2 size={16} /> {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm text-white/45">Order summary</div>
              <div className="mt-2 text-xl font-medium">
                Elite Aesthetic Physique System™
              </div>
            </div>
            <div className="text-2xl font-semibold">$397</div>
          </div>

          <div className="mt-8 space-y-4">
            {[
              "Full programme access",
              "Premium dashboard",
              "Progress tracker",
              "Case-study style experience",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/70">
                {item}
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-3">
            <input
              placeholder="Email address"
              className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none placeholder:text-white/30"
            />
            <input
              placeholder="Card number"
              className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none placeholder:text-white/30"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="MM/YY"
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none placeholder:text-white/30"
              />
              <input
                placeholder="CVC"
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm outline-none placeholder:text-white/30"
              />
            </div>
          </div>

          <button
            onClick={() => {
              setPurchased(true);
              setCurrentPage("dashboard");
            }}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950"
          >
            Complete Purchase <Lock size={16} />
          </button>
          <div className="mt-4 text-center text-xs text-white/40">
            Secure checkout. Access is delivered instantly.
          </div>
        </div>
      </div>
    </Section>
  );
}

function DashboardPage({ setCurrentPage, completion }) {
  return (
    <Section className="py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[1fr_.8fr]">
        <div>
          <div className="text-sm uppercase tracking-[0.2em] text-white/40">
            Dashboard
          </div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            Welcome in.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/60">
            This platform is designed to keep your focus narrow and your progress visible. Start with the first lesson, then follow the sequence.
          </p>

          <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-sm text-white/45">Start here</div>
                <div className="mt-2 text-2xl font-medium">
                  Module 1 — Foundation
                </div>
                <p className="mt-2 max-w-xl text-sm leading-7 text-white/60">
                  Begin with orientation, baseline setup, and the audit process. This reduces confusion and makes the rest of the programme easier to execute.
                </p>
              </div>
              <button
                onClick={() => setCurrentPage("course")}
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950"
              >
                Open Modules <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {dashboardCards.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5">
                  <Icon size={18} />
                  <div className="mt-4 text-lg font-medium">{card.title}</div>
                  <p className="mt-2 text-sm leading-7 text-white/60">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="text-sm text-white/45">Progress</div>
          <div className="mt-3 text-4xl font-semibold">{completion}%</div>
          <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-white transition-all"
              style={{ width: `${completion}%` }}
            />
          </div>
          <p className="mt-4 text-sm leading-7 text-white/60">
            Progress updates as you complete lessons. The goal is not speed. It is clean execution.
          </p>

          <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
            <div className="text-sm font-medium text-white">
              This week’s priority
            </div>
            <p className="mt-2 text-sm leading-7 text-white/60">
              Complete your audit, set your weekly training rhythm, and log your first progress metrics.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function CoursePage({ activeLessonId, setActiveLessonId, setCurrentPage, completedLessons }) {
  return (
    <Section className="py-12 sm:py-16">
      <div className="mb-8 max-w-3xl">
        <div className="text-sm uppercase tracking-[0.2em] text-white/40">
          Programme Modules
        </div>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">
          Move in sequence. Keep your focus narrow.
        </h1>
        <p className="mt-4 text-base leading-8 text-white/60">
          Each module is designed to solve the problem directly in front of you. Nothing extra. Nothing early.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <div className="space-y-4">
          {modules.map((module) => (
            <div key={module.id} className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-4">
              <div className="px-2 pb-3 pt-1">
                <div className="text-xs uppercase tracking-[0.2em] text-white/35">
                  Phase {module.id}
                </div>
                <div className="mt-2 text-xl font-medium">{module.title}</div>
                <p className="mt-2 text-sm leading-7 text-white/55">
                  {module.subtitle}
                </p>
              </div>
              <div className="space-y-2">
                {module.lessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    onClick={() => {
                      setActiveLessonId(lesson.id);
                      setCurrentPage("lesson");
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-2xl border px-3 py-3 text-left transition",
                      activeLessonId === lesson.id
                        ? "border-white/20 bg-white/10"
                        : "border-white/10 bg-black/10 hover:bg-white/[0.05]"
                    )}
                  >
                    <div>
                      <div className="text-sm font-medium text-white">
                        {lesson.title}
                      </div>
                      <div className="mt-1 text-xs text-white/45">
                        {lesson.duration}
                      </div>
                    </div>
                    {completedLessons.has(lesson.id) ? (
                      <CheckCircle2 size={16} className="text-white" />
                    ) : (
                      <PlayCircle size={16} className="text-white/55" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="text-sm text-white/45">Select a lesson</div>
          <div className="mt-3 text-3xl font-semibold tracking-tight">
            Start with Module 1, Lesson 1.
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">
            The structure is sequential by design. It keeps the experience simple, and it ensures each lesson lands at the right moment.
          </p>
          <button
            onClick={() => {
              setActiveLessonId("1-1");
              setCurrentPage("lesson");
            }}
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950"
          >
            Open First Lesson <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </Section>
  );
}

function LessonPage({ activeLesson, goToNextLesson, completeLesson, completedLessons }) {
  if (!activeLesson) return null;

  const isCompleted = completedLessons.has(activeLesson.id);

  return (
    <Section className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="text-sm uppercase tracking-[0.2em] text-white/40">
                Lesson
              </div>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight">
                {activeLesson.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/60">
                {activeLesson.outcome}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/65">
              {activeLesson.duration}
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
            <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-6">
              <div className="text-sm font-medium text-white">Teaching</div>
              <p className="mt-4 text-sm leading-8 text-white/70">
                {activeLesson.content.teaching}
              </p>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-black/20 p-6">
              <div className="text-sm font-medium text-white">Key takeaway</div>
              <p className="mt-4 text-lg leading-8 text-white/85">
                {activeLesson.content.takeaway}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-[1.75rem] border border-white/10 bg-black/20 p-6">
            <div className="text-sm font-medium text-white">Action steps</div>
            <div className="mt-4 grid gap-3">
              {activeLesson.content.actions.map((step, index) => (
                <div
                  key={step}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm leading-7 text-white/70"
                >
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 text-xs text-white/60">
                    {index + 1}
                  </div>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {!isCompleted ? (
              <button
                onClick={() => completeLesson(activeLesson.id)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950"
              >
                Mark Complete <CheckCircle2 size={16} />
              </button>
            ) : (
              <div className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white">
                Completed <CheckCircle2 size={16} />
              </div>
            )}

            <button
              onClick={goToNextLesson}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white"
            >
              Next Lesson <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}

function AboutPage() {
  return (
    <Section className="py-16 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
        <div>
          <div className="text-sm uppercase tracking-[0.2em] text-white/40">
            About
          </div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            Authority, without noise.
          </h1>
        </div>
        <div className="space-y-5 text-base leading-8 text-white/65">
          <p>
            This platform is built around one belief: most lifters do not need more information. They need a cleaner system.
          </p>
          <p>
            The methodology combines aesthetic-focused programming, progression logic, and simple compliance tools to make execution easier and results more visible.
          </p>
          <p>
            The experience is intentionally restrained. Every page, lesson, and tool exists to answer one question: what does the user need right now — and nothing more?
          </p>
        </div>
      </div>
    </Section>
  );
}

function CaseStudiesPage({ setCurrentPage }) {
  return (
    <Section className="py-16 sm:py-20">
      <div className="max-w-3xl">
        <div className="text-sm uppercase tracking-[0.2em] text-white/40">
          Results
        </div>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">
          Clean proof. Scannable trust.
        </h1>
        <p className="mt-4 text-base leading-8 text-white/60">
          The strongest evidence is simple: users understand the system, follow it, and produce visible change.
        </p>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {caseStudies.map((item) => (
          <div key={item.name} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6">
            <div className="flex items-center gap-3 text-white/75">
              <User size={16} />
              <span className="text-sm font-medium">{item.name}</span>
            </div>
            <div className="mt-6 text-xl font-medium leading-8">
              {item.result}
            </div>
            <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-black/20 p-4">
              <div className="flex items-center gap-2 text-white/50">
                <Quote size={14} />
                <span className="text-xs uppercase tracking-[0.2em]">
                  Client note
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-white/70">
                {item.quote}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <button
          onClick={() => setCurrentPage("product")}
          className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950"
        >
          View the Programme <ArrowRight size={16} />
        </button>
      </div>
    </Section>
  );
}

function TrackerPage() {
  const weeklyData = [
    ["Training completed", "4 / 5"],
    ["Protein target hit", "6 / 7 days"],
    ["Average steps", "9,420"],
    ["Weekly score", "13 / 15"],
  ];

  return (
    <Section className="py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[1fr_.9fr]">
        <div>
          <div className="text-sm uppercase tracking-[0.2em] text-white/40">
            Progress Tracker
          </div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            Measure what keeps you moving.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/60">
            The tracker is intentionally simple. It focuses on compliance, not noise. These are the few metrics that tell you whether the system is working.
          </p>
          <div className="mt-8 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
            {weeklyData.map(([label, value], index) => (
              <div
                key={label}
                className={cn(
                  "flex items-center justify-between px-5 py-4",
                  index !== weeklyData.length - 1 && "border-b border-white/10"
                )}
              >
                <div className="text-sm text-white/60">{label}</div>
                <div className="text-sm font-medium text-white">{value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="text-sm font-medium text-white">Weekly check-in</div>
          <div className="mt-5 space-y-4">
            {[
              "What improved this week?",
              "Where did compliance slip?",
              "What will you tighten next week?",
            ].map((prompt) => (
              <div key={prompt}>
                <div className="mb-2 text-sm text-white/65">{prompt}</div>
                <div className="h-24 rounded-2xl border border-white/10 bg-black/20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export default function App() {
  const [purchased, setPurchased] = useState(false);
  const [currentPage, setCurrentPage] = useState("landing");
  const [activeLessonId, setActiveLessonId] = useState("1-1");
  const [completedLessons, setCompletedLessons] = useState(new Set());

  const allLessons = useMemo(() => modules.flatMap((m) => m.lessons), []);
  const activeLesson = allLessons.find((lesson) => lesson.id === activeLessonId);
  const completion = Math.round((completedLessons.size / allLessons.length) * 100);

  const completeLesson = (id) => {
    setCompletedLessons((prev) => new Set([...prev, id]));
  };

  const goToNextLesson = () => {
    const currentIndex = allLessons.findIndex((lesson) => lesson.id === activeLessonId);
    const next = allLessons[currentIndex + 1];
    if (next) {
      setActiveLessonId(next.id);
    } else {
      setCurrentPage("tracker");
    }
  };

  return (
    <Shell
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      purchased={purchased}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          {currentPage === "landing" && <LandingPage setCurrentPage={setCurrentPage} />}
          {currentPage === "product" && <ProductPage setCurrentPage={setCurrentPage} />}
          {currentPage === "checkout" && (
            <CheckoutPage setPurchased={setPurchased} setCurrentPage={setCurrentPage} />
          )}
          {currentPage === "dashboard" && (
            <DashboardPage setCurrentPage={setCurrentPage} completion={completion} />
          )}
          {currentPage === "course" && (
            <CoursePage
              activeLessonId={activeLessonId}
              setActiveLessonId={setActiveLessonId}
              setCurrentPage={setCurrentPage}
              completedLessons={completedLessons}
            />
          )}
          {currentPage === "lesson" && (
            <LessonPage
              activeLesson={activeLesson}
              goToNextLesson={goToNextLesson}
              completeLesson={completeLesson}
              completedLessons={completedLessons}
            />
          )}
          {currentPage === "about" && <AboutPage />}
          {currentPage === "case-studies" && (
            <CaseStudiesPage setCurrentPage={setCurrentPage} />
          )}
          {currentPage === "tracker" && <TrackerPage />}
        </motion.div>
      </AnimatePresence>
    </Shell>
  );
}
