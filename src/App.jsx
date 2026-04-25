import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FileText,
  Gauge,
  LineChart as LineChartIcon,
  PieChart,
  TrendingUp,
  WalletCards,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = {
  paper: "#F7F5F0",
  ink: "#111110",
  forest: "#1F3D2B",
  sage: "#9BC7A6",
  signal: "#8B2020",
  amber: "#C4791A",
  border: "#D8D3C6",
  rowGray: "#F0EDE7",
  subtotal: "#E8F0EB",
  positive: "#D6EBD8",
  negative: "#F5DEDE",
  midGray: "#9B9690",
  lightGray: "#C8C3B8",
  slate: "#6B6A65",
  white: "#FFFFFF",
};

const months = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];

const financialTrend = [
  { month: "Oct", actual: 780, budget: 760, cash: 5200, burn: 410, runway: 12.7 },
  { month: "Nov", actual: 825, budget: 790, cash: 4790, burn: 430, runway: 11.1 },
  { month: "Dec", actual: 880, budget: 850, cash: 4360, burn: 445, runway: 9.8 },
  { month: "Jan", actual: 925, budget: 910, cash: 3915, burn: 455, runway: 8.6 },
  { month: "Feb", actual: 990, budget: 965, cash: 3460, burn: 475, runway: 7.3 },
  { month: "Mar", actual: 1040, budget: 1025, cash: 2985, burn: 500, runway: 6.0 },
];

const arrBridge = [
  { name: "Starting ARR", value: 11800, type: "start" },
  { name: "New", value: 840, type: "up" },
  { name: "Expansion", value: 320, type: "up" },
  { name: "Churn", value: -280, type: "down" },
  { name: "Ending ARR", value: 12680, type: "end" },
];

const opexByDept = [
  { dept: "R&D", actual: 420, budget: 390 },
  { dept: "S&M", actual: 335, budget: 360 },
  { dept: "G&A", actual: 215, budget: 205 },
  { dept: "CS", actual: 150, budget: 145 },
];

const kpiRows = [
  ["ARR", "$12.7M", "$12.4M", "▲ $280K", "On track"],
  ["Net burn", "($500K)", "($460K)", "▼ ($40K)", "At risk"],
  ["Runway", "6.0 mo", "6.5 mo", "▼ (0.5 mo)", "At risk"],
  ["Gross margin", "74.2%", "73.0%", "▲ 1.2 pts", "On track"],
  ["Headcount", "48", "47", "▼ (1)", "Off track"],
];

const statementRows = [
  ["Revenue", "1,040.0K", "1,025.0K", "15.0K", "1.5%"],
  ["Cost of revenue", "(268.0K)", "(277.0K)", "9.0K", "3.2%"],
  ["Gross profit", "772.0K", "748.0K", "24.0K", "3.2%"],
  ["Sales and marketing", "(335.0K)", "(360.0K)", "25.0K", "6.9%"],
  ["Research and development", "(420.0K)", "(390.0K)", "(30.0K)", "(7.7%)"],
  ["General and administrative", "(215.0K)", "(205.0K)", "(10.0K)", "(4.9%)"],
  ["Operating income", "(198.0K)", "(207.0K)", "9.0K", "4.3%"],
];

const actions = [
  ["Reforecast Q2 hiring plan", "CFO", "Apr 12", "$210K", "High", "At risk"],
  ["Clean up deferred revenue mapping", "Controller", "Apr 18", "$85K", "High", "On track"],
  ["Review contractor spend", "Founder", "Apr 20", "$120K", "Medium", "At risk"],
  ["Validate churn forecast", "RevOps", "Apr 22", "$280K", "High", "Off track"],
  ["Finalize board packet appendix", "ESS", "Apr 24", "—", "Medium", "On track"],
];

const boardMetrics = [
  ["Ending ARR", "$12.7M", "▲ 22.4% YoY", "On track"],
  ["Net revenue retention", "112.4%", "▼ (2.1 pts) QoQ", "At risk"],
  ["Cash", "$3.0M", "6.0 mo runway", "At risk"],
  ["Net burn", "($500K)", "▼ ($40K) vs plan", "At risk"],
  ["Gross margin", "74.2%", "▲ 1.2 pts vs plan", "On track"],
];

function formatShort(value, prefix = "") {
  if (value === 0) return "—";
  const abs = Math.abs(value);
  const sign = value < 0 ? "(" : "";
  const close = value < 0 ? ")" : "";
  if (abs >= 10000) return `${sign}${prefix}${(abs / 1000).toFixed(1)}M${close}`;
  if (abs >= 10) return `${sign}${prefix}${abs.toFixed(1)}K${close}`;
  return `${sign}${prefix}${abs}${close}`;
}

function StatusBadge({ status }) {
  const tone =
    status === "On track"
      ? { bg: COLORS.forest, fg: COLORS.white }
      : status === "At risk"
      ? { bg: COLORS.amber, fg: COLORS.white }
      : { bg: COLORS.signal, fg: COLORS.white };
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
      style={{ backgroundColor: tone.bg, color: tone.fg }}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" /> {status}
    </span>
  );
}

function Shell({ children, page, setPage }) {
  const nav = [
    ["Exec summary", Gauge],
    ["Monthly financials", FileText],
    ["Forecast + runway", TrendingUp],
    ["Performance KPIs", BarChart3],
    ["Board reporting", ClipboardList],
    ["Founder actions", CheckCircle2],
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: COLORS.paper, color: COLORS.ink }}>
      <div className="mx-auto max-w-[1480px] px-6 py-6">
        <header className="mb-6 flex items-center justify-between border-b pb-5" style={{ borderColor: COLORS.border }}>
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-black tracking-tight" style={{ backgroundColor: COLORS.ink, color: COLORS.paper }}>
              ESS
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: COLORS.slate }}>Client reporting operating system</div>
              <h1 className="font-serif text-3xl font-semibold tracking-[-0.02em]">ClientCo · March 2026</h1>
            </div>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <StatusBadge status="At risk" />
            <div className="rounded-full border px-3 py-1.5 text-xs" style={{ borderColor: COLORS.border, color: COLORS.slate }}>Close status: Day 5 complete</div>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-5">
          <aside className="col-span-12 lg:col-span-2">
            <nav className="sticky top-6 space-y-1 rounded-3xl border p-2" style={{ backgroundColor: "rgba(255,255,255,0.55)", borderColor: COLORS.border }}>
              {nav.map(([name, Icon]) => {
                const active = page === name;
                return (
                  <button
                    key={name}
                    onClick={() => setPage(name)}
                    className="flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left text-sm transition"
                    style={{ backgroundColor: active ? COLORS.forest : "transparent", color: active ? COLORS.white : COLORS.ink }}
                  >
                    <span className="flex items-center gap-2"><Icon size={16} /> {name}</span>
                    {active && <ChevronRight size={15} />}
                  </button>
                );
              })}
            </nav>
          </aside>
          <main className="col-span-12 lg:col-span-10">{children}</main>
        </div>
      </div>
    </div>
  );
}

function Card({ children, className = "", title, eyebrow, action }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className={`rounded-3xl border p-5 shadow-sm ${className}`}
      style={{ backgroundColor: COLORS.white, borderColor: COLORS.border }}
    >
      {(title || eyebrow || action) && (
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            {eyebrow && <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: COLORS.slate }}>{eyebrow}</div>}
            {title && <h2 className="border-l-4 pl-3 font-serif text-xl font-semibold tracking-[-0.01em]" style={{ borderColor: COLORS.forest }}>{title}</h2>}
          </div>
          {action}
        </div>
      )}
      {children}
    </motion.section>
  );
}

function KpiCard({ label, value, delta, status, icon: Icon }) {
  const positive = delta?.includes("▲");
  const negative = delta?.includes("▼");
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between">
        <div className="rounded-2xl p-2" style={{ backgroundColor: COLORS.subtotal, color: COLORS.forest }}><Icon size={18} /></div>
        {status && <StatusBadge status={status} />}
      </div>
      <div className="mt-5 text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: COLORS.slate }}>{label}</div>
      <div className="mt-1 text-3xl font-semibold tracking-[-0.03em]">{value}</div>
      <div className="mt-2 flex items-center gap-1 text-sm font-semibold" style={{ color: positive ? COLORS.forest : negative ? COLORS.signal : COLORS.slate }}>
        {positive ? <ArrowUpRight size={15} /> : negative ? <ArrowDownRight size={15} /> : null}
        {delta}
      </div>
    </Card>
  );
}

function FinanceTable({ rows = statementRows, headers = ["Metric", "Actual", "Budget", "Variance", "Var %"] }) {
  return (
    <div className="overflow-hidden rounded-2xl border" style={{ borderColor: COLORS.border }}>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr style={{ backgroundColor: COLORS.forest, color: COLORS.white }}>
            {headers.map((h, i) => <th key={h} className={`px-3 py-3 text-${i === 0 ? "left" : "right"} text-[11px] font-bold uppercase tracking-[0.14em]`}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => {
            const status = row[row.length - 1];
            const isTotal = String(row[0]).includes("Gross profit") || String(row[0]).includes("Operating income") || String(row[0]).includes("ARR");
            return (
              <tr key={row[0]} style={{ backgroundColor: isTotal ? COLORS.subtotal : idx % 2 ? COLORS.rowGray : COLORS.white }}>
                {row.map((cell, i) => (
                  <td key={i} className={`px-3 py-3 ${i === 0 ? "text-left font-medium" : "text-right tabular-nums"}`} style={{ color: String(cell).includes("▼") || String(cell).startsWith("(") ? COLORS.signal : String(cell).includes("▲") ? COLORS.forest : COLORS.ink }}>
                    {status && i === row.length - 1 && ["On track", "At risk", "Off track"].includes(String(cell)) ? <StatusBadge status={cell} /> : cell}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function ChartNote({ children }) {
  return <div className="mt-3 rounded-2xl border px-3 py-2 text-xs italic" style={{ borderColor: COLORS.border, color: COLORS.slate, backgroundColor: COLORS.paper }}>{children}</div>;
}

function ExecSummary() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="Ending ARR" value="$12.7M" delta="▲ 22.4% YoY" status="On track" icon={TrendingUp} />
        <KpiCard label="Gross margin" value="74.2%" delta="▲ 1.2 pts vs plan" status="On track" icon={PieChart} />
        <KpiCard label="Net burn" value="($500K)" delta="▼ ($40K) vs plan" status="At risk" icon={WalletCards} />
        <KpiCard label="Ending cash" value="$3.0M" delta="▼ ($475K) MoM" status="At risk" icon={WalletCards} />
        <KpiCard label="Runway" value="6.0 mo" delta="▼ (0.5 mo) vs plan" status="At risk" icon={Gauge} />
        <KpiCard label="Headcount" value="48" delta="▼ 1 over plan" status="Off track" icon={CalendarDays} />
      </div>

      <div className="grid grid-cols-12 gap-5">
        <Card className="col-span-12 xl:col-span-8" title="Executive snapshot" eyebrow="CFO view">
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={financialTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid stroke={COLORS.border} vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={{ stroke: COLORS.border }} />
                <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}K`} />
                <Tooltip formatter={(v, n) => [`$${v}K`, n === "actual" ? "Actual revenue" : "Budget"]} />
                <Legend />
                <Bar dataKey="actual" name="Actuals" fill={COLORS.forest} radius={[8, 8, 0, 0]} />
                <Line type="monotone" dataKey="budget" name="Budget" stroke={COLORS.midGray} strokeWidth={3} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <ChartNote>Excel target: Operating Financials Template → Monthly Financials!RevenueActual, RevenueBudget. Replace sample values after QuickBooks close and forecast refresh.</ChartNote>
        </Card>

        <Card className="col-span-12 xl:col-span-4" title="CFO narrative" eyebrow="What changed">
          <div className="space-y-4">
            <Narrative title="What happened" text="Revenue finished $15K ahead of plan. R&D hiring and contractor timing drove burn $40K above budget." />
            <Narrative title="Why it matters" text="Current cash supports 6.0 months of runway. Without action, runway falls below the six-month threshold in April." />
            <Narrative title="What to do next" text="Freeze two non-critical roles and reduce contractor spend by $80K in Q2 while sales pipeline is reforecasted." />
          </div>
        </Card>
      </div>
    </div>
  );
}

function Narrative({ title, text }) {
  return (
    <div className="rounded-2xl border p-4" style={{ borderColor: COLORS.border, backgroundColor: COLORS.paper }}>
      <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: COLORS.forest }}>{title}</div>
      <p className="text-sm leading-6" style={{ color: COLORS.ink }}>{text}</p>
    </div>
  );
}

function MonthlyFinancials() {
  return (
    <div className="grid grid-cols-12 gap-5">
      <Card className="col-span-12 xl:col-span-8" title="P&L summary" eyebrow="March 2026 vs budget">
        <FinanceTable />
        <ChartNote>Excel target: Operating Financials Template → P&L!MonthlyPacketTable. PowerPoint target: Monthly Financial Packet → P&L Summary slide.</ChartNote>
      </Card>
      <Card className="col-span-12 xl:col-span-4" title="Close checklist" eyebrow="QuickBooks status">
        <Checklist />
      </Card>
      <Card className="col-span-12 xl:col-span-6" title="Operating expenses by department" eyebrow="Actual vs budget">
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={opexByDept} layout="vertical" margin={{ left: 20, right: 10, top: 5, bottom: 5 }}>
              <CartesianGrid stroke={COLORS.border} horizontal={false} />
              <XAxis type="number" tickFormatter={(v) => `$${v}K`} tickLine={false} axisLine={{ stroke: COLORS.border }} />
              <YAxis type="category" dataKey="dept" tickLine={false} axisLine={false} />
              <Tooltip formatter={(v) => `$${v}K`} />
              <Legend />
              <Bar dataKey="actual" name="Actuals" fill={COLORS.forest} radius={[0, 8, 8, 0]} />
              <Bar dataKey="budget" name="Budget" fill={COLORS.midGray} radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <ChartNote>Excel target: Operating Financials Template → Opex Detail!DeptOpexActualBudget.</ChartNote>
      </Card>
      <Card className="col-span-12 xl:col-span-6" title="Cash and burn" eyebrow="Runway control">
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={financialTrend} margin={{ left: 0, right: 10, top: 5, bottom: 5 }}>
              <CartesianGrid stroke={COLORS.border} vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={{ stroke: COLORS.border }} />
              <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}K`} />
              <Tooltip formatter={(v, n) => [n === "runway" ? `${v} mo` : `$${v}K`, n]} />
              <Legend />
              <Line type="monotone" dataKey="cash" name="Ending cash" stroke={COLORS.forest} strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="burn" name="Net burn" stroke={COLORS.midGray} strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <ChartNote>Excel target: Operating Financials Template → Cash Flow!EndingCash, NetBurn, RunwayMonths.</ChartNote>
      </Card>
    </div>
  );
}

function Checklist() {
  const items = [
    ["Bank feeds reconciled", true],
    ["Payroll booked", true],
    ["Deferred revenue reviewed", false],
    ["Accruals posted", true],
    ["Variance commentary drafted", false],
    ["Founder review complete", false],
  ];
  return (
    <div className="space-y-3">
      {items.map(([label, done]) => (
        <div key={label} className="flex items-center justify-between rounded-2xl border p-3" style={{ borderColor: COLORS.border, backgroundColor: done ? COLORS.subtotal : COLORS.paper }}>
          <span className="text-sm font-medium">{label}</span>
          {done ? <CheckCircle2 size={18} color={COLORS.forest} /> : <AlertTriangle size={18} color={COLORS.amber} />}
        </div>
      ))}
    </div>
  );
}

function ForecastRunway() {
  const forecastRows = [
    ["Starting ARR", "11.8M", "12.7M", "13.4M", "14.1M", "Formula-driven"],
    ["New ARR", "840K", "920K", "1.0M", "1.1M", "Driver-based"],
    ["Expansion ARR", "320K", "350K", "365K", "380K", "Driver-based"],
    ["Churned ARR", "(280K)", "(310K)", "(325K)", "(340K)", "Driver-based"],
    ["Ending ARR", "12.7M", "13.4M", "14.1M", "15.2M", "Formula-driven"],
    ["Ending cash", "3.0M", "2.5M", "2.1M", "1.8M", "Formula-driven"],
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {["Base case", "Upside case", "Downside case"].map((scenario, i) => (
          <Card key={scenario} className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: COLORS.slate }}>Scenario</div>
                <div className="mt-1 font-serif text-2xl font-semibold">{scenario}</div>
              </div>
              <div className="rounded-full px-3 py-1 text-xs font-semibold" style={{ backgroundColor: i === 0 ? COLORS.forest : COLORS.rowGray, color: i === 0 ? COLORS.white : COLORS.ink }}>{i === 0 ? "Active" : "Placeholder"}</div>
            </div>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-12 gap-5">
        <Card className="col-span-12 xl:col-span-7" title="ARR roll-forward" eyebrow="Starting ARR to ending ARR">
          <div className="h-[315px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={arrBridge} margin={{ top: 15, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid stroke={COLORS.border} vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={{ stroke: COLORS.border }} />
                <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(1)}M`} tickLine={false} axisLine={false} />
                <Tooltip formatter={(v) => `$${Math.abs(v / 1000).toFixed(1)}M`} />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {arrBridge.map((entry, index) => (
                    <Cell key={index} fill={entry.type === "down" ? COLORS.signal : entry.type === "start" || entry.type === "end" ? COLORS.ink : COLORS.forest} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <ChartNote>Excel target: Forecast Model → ARR Forecast!StartingARR, NewARR, ExpansionARR, ChurnedARR, EndingARR. Rule: only first Starting ARR is an input; all future Starting ARR references prior period Ending ARR.</ChartNote>
        </Card>
        <Card className="col-span-12 xl:col-span-5" title="Forecast control table" eyebrow="Model-linked structure">
          <FinanceTable rows={forecastRows} headers={["Line item", "Mar", "Apr", "May", "Jun", "Source"]} />
          <ChartNote>Model governance: assumptions live in driver blocks. Dashboard cells should reference calculated model outputs, not raw assumptions.</ChartNote>
        </Card>
      </div>
    </div>
  );
}

function PerformanceKPIs() {
  const segment = [
    { name: "Enterprise", arr: 6200 },
    { name: "Mid-market", arr: 4100 },
    { name: "SMB", arr: 2380 },
  ];
  return (
    <div className="grid grid-cols-12 gap-5">
      <Card className="col-span-12 xl:col-span-8" title="Performance KPI table" eyebrow="Operating review">
        <FinanceTable rows={kpiRows} headers={["Metric", "Actual", "Plan", "Variance", "Status"]} />
      </Card>
      <Card className="col-span-12 xl:col-span-4" title="Sales efficiency" eyebrow="Quarterly trend">
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={financialTrend}>
              <CartesianGrid stroke={COLORS.border} vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={{ stroke: COLORS.border }} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="actual" name="Bookings" stroke={COLORS.forest} fill={COLORS.sage} fillOpacity={0.35} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card className="col-span-12 xl:col-span-6" title="ARR by segment" eyebrow="Customer concentration view">
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={segment} layout="vertical" margin={{ left: 30, right: 10, top: 5, bottom: 5 }}>
              <CartesianGrid stroke={COLORS.border} horizontal={false} />
              <XAxis type="number" tickFormatter={(v) => `$${(v / 1000).toFixed(1)}M`} tickLine={false} axisLine={{ stroke: COLORS.border }} />
              <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} />
              <Tooltip formatter={(v) => `$${(v / 1000).toFixed(1)}M`} />
              <Bar dataKey="arr" fill={COLORS.forest} radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card className="col-span-12 xl:col-span-6" title="Burn multiple and CAC payback" eyebrow="Unit economics placeholder">
        <div className="grid grid-cols-2 gap-4">
          <KpiCard label="Burn multiple" value="1.4x" delta="▲ 0.2x better QoQ" status="On track" icon={LineChartIcon} />
          <KpiCard label="CAC payback" value="16.5 mo" delta="▼ (1.1 mo) QoQ" status="At risk" icon={Gauge} />
        </div>
        <ChartNote>Excel target: KPI Model → Unit Economics!BurnMultiple, CACPayback, NRR, GRR, LogoChurn.</ChartNote>
      </Card>
    </div>
  );
}

function BoardReporting() {
  return (
    <div className="space-y-5">
      <Card title="Board one-page summary" eyebrow="Investor-ready view">
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 xl:col-span-7">
            <FinanceTable rows={boardMetrics} headers={["Metric", "Current", "Change", "Status"]} />
          </div>
          <div className="col-span-12 xl:col-span-5 space-y-4">
            <Narrative title="Key wins" text="Enterprise pipeline expanded to $4.8M and gross margin improved to 74.2%. March revenue closed ahead of plan." />
            <Narrative title="Key risks" text="Runway is now 6.0 months. R&D hiring and contractor spend need action before Q2 plan is locked." />
            <Narrative title="Decisions needed" text="Approve revised hiring plan, contractor reduction target, and revised pipeline conversion assumptions." />
          </div>
        </div>
      </Card>
      <div className="grid grid-cols-12 gap-5">
        <Card className="col-span-12 xl:col-span-6" title="Cash runway" eyebrow="Board chart">
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={financialTrend}>
                <CartesianGrid stroke={COLORS.border} vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={{ stroke: COLORS.border }} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip formatter={(v, n) => [n === "runway" ? `${v} mo` : `$${v}K`, n]} />
                <Line type="monotone" dataKey="runway" name="Runway months" stroke={COLORS.forest} strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <ChartNote>PowerPoint target: Board Investor Update → Runway slide. Excel source: Cash Flow!RunwayMonths.</ChartNote>
        </Card>
        <Card className="col-span-12 xl:col-span-6" title="Appendix navigation" eyebrow="Board packet structure">
          <div className="grid grid-cols-2 gap-3">
            {["Financial statements", "ARR detail", "Hiring plan", "Revenue bridge", "Opex detail", "Accounting notes", "KPI definitions", "Link map"].map((item, i) => (
              <div key={item} className="rounded-2xl border p-4" style={{ borderColor: COLORS.border, backgroundColor: i % 2 ? COLORS.paper : COLORS.white }}>
                <div className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: COLORS.slate }}>Appendix {String.fromCharCode(65 + i)}</div>
                <div className="mt-1 text-sm font-semibold">{item}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function FounderActions() {
  return (
    <div className="grid grid-cols-12 gap-5">
      <Card className="col-span-12" title="Founder action dashboard" eyebrow="Reporting into decisions">
        <FinanceTable rows={actions} headers={["Issue requiring action", "Owner", "Due", "Financial impact", "Priority", "Status"]} />
        <ChartNote>Operational target: Monthly operating review agenda. Each action should tie to a financial statement line, KPI, or forecast driver.</ChartNote>
      </Card>
      <Card className="col-span-12 xl:col-span-4" title="Decision filter" eyebrow="CFO rule">
        <div className="space-y-3 text-sm leading-6">
          <p><strong>Act now</strong> when runway moves by more than 0.5 months, burn variance exceeds $25K, or forecast confidence changes materially.</p>
          <p><strong>Escalate</strong> when the issue affects board guidance, covenant-like investor commitments, or cash-out timing.</p>
        </div>
      </Card>
      <Card className="col-span-12 xl:col-span-8" title="Reusable reporting system" eyebrow="Design rationale">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <Narrative title="Hierarchy" text="KPIs first, charts second, tables third, narrative last. The user sees status before detail." />
          <Narrative title="Components" text="KPI cards, variance tables, chart cards, status badges, checklist modules, and action tables repeat across pages." />
          <Narrative title="Model connection" text="Dashboards reference calculated Excel outputs and named ranges. PowerPoint decks use the same chart and table targets." />
        </div>
      </Card>
    </div>
  );
}

export default function ESSClientReportingDashboardSuite() {
  const [page, setPage] = useState("Exec summary");
  const content = useMemo(() => {
    switch (page) {
      case "Monthly financials": return <MonthlyFinancials />;
      case "Forecast + runway": return <ForecastRunway />;
      case "Performance KPIs": return <PerformanceKPIs />;
      case "Board reporting": return <BoardReporting />;
      case "Founder actions": return <FounderActions />;
      default: return <ExecSummary />;
    }
  }, [page]);

  return <Shell page={page} setPage={setPage}>{content}</Shell>;
}
