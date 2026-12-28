"use client";

import { useCallback, useEffect, useState } from "react";
import { Activity, BarChart3, RefreshCw, Wallet } from "lucide-react";

type FuturesTrade = {
  trade_id: number;
  symbol: string;
  direction: string;
  status: string;
  entry_price?: number | string | null;
  planned_entry_price?: number | string | null;
  exit_price?: number | string | null;
  net_pnl?: number | string | null;
  gross_pnl?: number | string | null;
  fees?: number | string | null;
  entry_time?: string | null;
  signal_time?: string | null;
  exit_time?: string | null;
  exit_reason?: string | null;
};

type DashboardData = {
  trading_mode: "PAPER";
  live_execution_enabled: false;
  session: {
    session_id: string;
    status: string;
    initial_equity: number | string;
    current_equity: number | string;
    realized_pnl: number | string;
    unrealized_pnl: number | string;
    peak_equity: number | string;
  };
  trades: FuturesTrade[];
  equity_points: Array<{
    timestamp: string;
    equity: number | string;
    balance?: number | string;
    drawdown_pct?: number | string;
  }>;
  counts: {
    trades: number;
    equity_points: number;
  };
};

function numeric(value: number | string | null | undefined): number {
  if (value === null || value === undefined || value === "") return 0;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function money(value: number | string | null | undefined): string {
  return `${numeric(value).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} USDT`;
}

function signedMoney(value: number | string | null | undefined): string {
  const amount = numeric(value);
  const sign = amount > 0 ? "+" : amount < 0 ? "-" : "";
  return `${sign}${Math.abs(amount).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} USDT`;
}

function Metric({
  label,
  value,
  detail,
  positive,
}: {
  label: string;
  value: string;
  detail: string;
  positive?: boolean;
}) {
  return (
    <div className="rounded-xl border border-border/80 bg-background/50 p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`mt-3 text-xl font-semibold tracking-tight ${
        positive === undefined
          ? "text-foreground"
          : positive
            ? "text-emerald-400"
            : "text-rose-400"
      }`}>{value}</p>
      <p className="mt-2 text-[10px] text-muted-foreground">{detail}</p>
    </div>
  );
}

export default function FuturesPaperTradingPanel() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async (): Promise<DashboardData> => {
    const response = await fetch("/api/futures-paper/dashboard", {
      method: "GET",
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        typeof result?.detail === "string"
          ? result.detail
          : `Dashboard request failed (${response.status})`,
      );
    }

    if (
      result?.trading_mode !== "PAPER" ||
      result?.live_execution_enabled !== false ||
      !result?.session ||
      !Array.isArray(result?.trades)
    ) {
      throw new Error("The Futures API returned an unexpected dashboard response.");
    }

    return result as DashboardData;
  }, []);

  const refreshDashboard = useCallback(async () => {
    setRefreshing(true);
    setError("");

    try {
      const result = await fetchDashboard();
      setData(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load Futures paper data.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [fetchDashboard]);

  useEffect(() => {
    let active = true;

    fetchDashboard()
      .then((result) => {
        if (active) setData(result);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load Futures paper data.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [fetchDashboard]);

  const trades = data?.trades ?? [];
  const closedTrades = trades.filter(
    (trade) => trade.status.toUpperCase() === "CLOSED",
  );
  const openTrades = trades.filter(
    (trade) => trade.status.toUpperCase() !== "CLOSED",
  );
  const wins = closedTrades.filter((trade) => numeric(trade.net_pnl) > 0);
  const losses = closedTrades.filter((trade) => numeric(trade.net_pnl) < 0);
  const winRate = wins.length + losses.length > 0
    ? (wins.length / (wins.length + losses.length)) * 100
    : null;

  const session = data?.session;

  return (
    <div className="space-y-5">
      <section
        id="paper-account"
        className="scroll-mt-6 rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-500/[0.08] via-card to-pink-500/[0.05] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8cbfff]">
              Existing bot paper engine
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              Futures Paper Account
            </h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Read-only view of the existing internal Futures paper account.
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
            <Wallet className="h-5 w-5" />
          </div>
        </div>

        {loading ? (
          <p className="mt-6 text-sm text-muted-foreground">
            Loading Futures paper account...
          </p>
        ) : session ? (
          <>
            <div className="mt-6 rounded-xl border border-border/80 bg-background/60 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Current equity
              </p>
              <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
                {money(session.current_equity)}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Initial equity: {money(session.initial_equity)} | Account status: {session.status}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Metric
                label="Open trades"
                value={String(openTrades.length)}
                detail="Persisted non-closed trades in latest response"
              />
              <Metric
                label="Closed trades"
                value={String(closedTrades.length)}
                detail="Persisted closed trades in latest response"
              />
            </div>
          </>
        ) : (
          <p className="mt-6 text-sm text-muted-foreground">
            Futures paper account data is not available.
          </p>
        )}
      </section>

      <section
        id="performance"
        className="scroll-mt-6 rounded-2xl border border-border bg-card p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8cbfff]">
              Persisted engine results
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              Performance analytics
            </h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Results calculated from the existing Futures paper trade records.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void refreshDashboard()}
            disabled={refreshing}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-background px-3 text-xs font-medium text-muted-foreground transition hover:text-foreground disabled:opacity-40"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {session && (
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Metric
              label="Realized P&L"
              value={signedMoney(session.realized_pnl)}
              detail="Recorded realized profit and loss"
              positive={numeric(session.realized_pnl) >= 0}
            />
            <Metric
              label="Unrealized P&L"
              value={signedMoney(session.unrealized_pnl)}
              detail="Open-position paper P&L"
              positive={numeric(session.unrealized_pnl) >= 0}
            />
            <Metric
              label="Win rate"
              value={winRate === null ? "N/A" : `${winRate.toFixed(1)}%`}
              detail={`${wins.length} wins | ${losses.length} losses`}
            />
            <Metric
              label="Peak equity"
              value={money(session.peak_equity)}
              detail="Highest recorded account equity"
            />
          </div>
        )}
      </section>

      <section
        id="trade-history"
        className="scroll-mt-6 rounded-2xl border border-border bg-card p-5 sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8cbfff]">
              Persisted trade records
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              Futures trade history
            </h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Entries, exits, outcomes and net P&L from the bot paper engine.
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-pink-400/15 bg-pink-500/10 text-pink-300">
            <Activity className="h-5 w-5" />
          </div>
        </div>

        {!loading && !error && data !== null && trades.length === 0 ? (
          <div className="mt-5 flex flex-col items-center rounded-xl border border-dashed border-border bg-background/40 px-5 py-9 text-center">
            <BarChart3 className="h-7 w-7 text-blue-300" />
            <p className="mt-3 text-sm font-semibold text-foreground">
              No Futures paper trades recorded
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Trade records will appear here when the existing paper engine records them.
            </p>
          </div>) : trades.length > 0 ? (
          <div className="mt-4">
            <div className="hidden grid-cols-[1.1fr_0.6fr_1fr_1fr_0.8fr] gap-3 border-b border-border pb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:grid">
              <span>Market</span>
              <span>Direction</span>
              <span>Entry / Exit</span>
              <span>Net P&L</span>
              <span>Status</span>
            </div>

            {trades.map((trade) => {
              const pnl = trade.net_pnl;
              const entry = trade.entry_price ?? trade.planned_entry_price;
              const date = trade.entry_time ?? trade.signal_time;

              return (
                <div
                  key={trade.trade_id}
                  className="grid gap-3 border-b border-border/70 py-4 text-xs last:border-b-0 sm:grid-cols-[1.1fr_0.6fr_1fr_1fr_0.8fr] sm:items-center"
                >
                  <div>
                    <p className="font-semibold text-foreground">{trade.symbol}</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      {date ? new Date(date).toLocaleString() : "Time unavailable"}
                    </p>
                  </div>
                  <span className={`w-fit rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                    trade.direction.toUpperCase() === "LONG"
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-rose-500/10 text-rose-400"
                  }`}>
                    {trade.direction}
                  </span>
                  <div>
                    <p className="text-muted-foreground">Entry / Exit</p>
                    <p className="mt-1 font-medium text-foreground">
                      {entry == null ? "N/A" : numeric(entry).toLocaleString()} / {trade.exit_price == null ? "Open" : numeric(trade.exit_price).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Net P&L</p>
                    <p className={`mt-1 font-semibold ${
                      pnl == null
                        ? "text-muted-foreground"
                        : numeric(pnl) >= 0
                          ? "text-emerald-400"
                          : "text-rose-400"
                    }`}>
                      {pnl == null ? "N/A" : signedMoney(pnl)}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Status</p>
                    <p className="mt-1 font-medium text-foreground">
                      {trade.status}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}
      </section>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-400/20 bg-rose-500/[0.06] px-4 py-3 text-xs leading-5 text-rose-300"
        >
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 text-[10px] text-muted-foreground">
        <Activity className="h-3.5 w-3.5 text-blue-300" />
        Read-only internal Futures paper account.
        <span>Live execution is disabled.</span>
      </div>
    </div>
  );
}
