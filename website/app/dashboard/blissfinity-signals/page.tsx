import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Clock3,
  Radio,
  ShieldCheck,
  Signal,
  Wallet,
} from "lucide-react";
import FuturesPaperTradingPanel from "@/components/dashboard/FuturesPaperTradingPanel";

const metrics = [
  {
    label: "Win Rate",
    value: "—",
    detail: "Awaiting closed paper trades",
    icon: BarChart3,
  },
  {
    label: "Active Signals",
    value: "—",
    detail: "No signal data connected",
    icon: Signal,
  },
  {
    label: "Paper Account",
    value: "Panel added",
    detail: "Read-only Futures paper account view below",
    icon: Wallet,
  },
  {
    label: "Net P&L",
    value: "—",
    detail: "No completed paper trades",
    icon: Activity,
  },
];

const sections = [
  { label: "Overview", href: "#overview" },
  { label: "Live Signals", href: "#live-signals" },
  { label: "Paper Account", href: "#paper-account" },
  { label: "Performance", href: "#performance" },
  { label: "Telegram", href: "#telegram" },
  { label: "Trade History", href: "#trade-history" },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8cbfff]">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-background/40 px-5 py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-sm font-semibold text-foreground">{title}</h3>
      <p className="mt-2 max-w-md text-xs leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

export default function BlissfinitySignalsPage() {
  return (
    <div className="relative min-h-full space-y-7 pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-blue-600/[0.10] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-[460px] h-72 w-72 rounded-full bg-pink-500/[0.06] blur-[110px]"
      />

      <div className="relative space-y-7">
        <header className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-300">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                Signal Intelligence
              </span>
              <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-300">
                Paper mode · Account panel added
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Blissfinity <span className="bliss-gradient-text">Signals</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
              Monitor signal quality, test performance with virtual trades,
              and manage your Telegram signal distribution from one workspace.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="#paper-account"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-950/20 transition hover:bg-blue-500"
            >
              <Wallet className="h-4 w-4" />
              View paper account
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </header>

        <div className="rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
            <div>
              <p className="text-sm font-semibold text-foreground">
                Paper trading only
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                This workspace is designed to evaluate signals using virtual
                trades. No real exchange orders are placed from this dashboard.
                Performance statistics will remain unavailable until trades
                have been recorded and closed.
              </p>
            </div>
          </div>
        </div>

        <nav className="flex gap-2 overflow-x-auto border-b border-border pb-3">
          {sections.map((section, index) => (
            <a
              key={section.href}
              href={section.href}
              className={`shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition ${
                index === 0
                  ? "border border-blue-400/20 bg-blue-500/10 text-blue-300"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              {section.label}
            </a>
          ))}
        </nav>

        <section id="overview" className="scroll-mt-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <SectionHeading
              eyebrow="Command centre"
              title="Signal overview"
              description="A live snapshot of your signal system and paper-trading results."
            />
            <span className="hidden items-center gap-2 text-[10px] text-muted-foreground sm:flex">
              <Clock3 className="h-3.5 w-3.5" />
              Awaiting data connection
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.label}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition hover:border-blue-400/30"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">
                        {metric.label}
                      </p>
                      <p className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                        {metric.value}
                      </p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="mt-3 text-[11px] text-muted-foreground">
                    {metric.detail}
                  </p>
                  <div className="mt-5 h-px bg-gradient-to-r from-[#2274da]/50 via-[#d299fa]/30 to-[#ff379d]/40" />
                </div>
              );
            })}
          </div>
        </section>
        <div className="grid gap-5">
          <section
            id="live-signals"
            className="scroll-mt-6 rounded-2xl border border-border bg-card p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <SectionHeading
                eyebrow="Signal feed"
                title="Live Signals"
                description="New calls, entry levels and signal lifecycle updates."
              />
              <span className="rounded-full border border-border bg-background px-3 py-1 text-[10px] font-medium text-muted-foreground">
                0 connected
              </span>
            </div>
            <div className="mt-6">
              <EmptyState
                icon={Radio}
                title="Waiting for signal connection"
                description="When the signal engine is connected, new LONG and SHORT calls will appear here with their entry zone, stop loss, take profit and status."
              />
            </div>
          </section>


        </div>



        <FuturesPaperTradingPanel />

        <div className="grid gap-5">
          <section
            id="telegram"
            className="scroll-mt-6 rounded-2xl border border-border bg-card p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <SectionHeading
                eyebrow="Distribution channel"
                title="Telegram integration"
                description="Publish new signals and send trade lifecycle updates to your community."
              />
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
                <Bot className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl border border-border bg-background/50 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300">
                  <Radio className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Telegram bot
                  </p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    No bot connected
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-2.5 py-1 text-[10px] font-medium text-amber-300">
                Not connected
              </span>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Signal publishing</span>
                <span className="text-muted-foreground">Not configured</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Trade updates</span>
                <span className="text-muted-foreground">Not configured</span>
              </div>
            </div>

            <button
              type="button"
              disabled
              className="mt-5 flex h-11 w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-border bg-background text-sm font-semibold text-muted-foreground"
            >
              Telegram setup coming next
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>


        </div>

        <section className="rounded-2xl border border-border bg-background/40 p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-300" />
                <p className="text-sm font-semibold text-foreground">
                  Evaluation before execution
                </p>
              </div>
              <p className="mt-1 max-w-2xl text-xs leading-6 text-muted-foreground">
                The goal is to establish measurable signal performance through
                paper trading before considering any live execution integration.
              </p>
            </div>
            <Link
              href="/dashboard/infrastructure"
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-blue-300 transition hover:text-blue-200"
            >
              Infrastructure
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}