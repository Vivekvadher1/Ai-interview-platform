import { useEffect, useState } from "react";
import {
  LuChartSpline,
  LuBrain,
  LuSparkles,
  LuTrophy,
  LuLoaderCircle,
  LuTriangleAlert,
} from "react-icons/lu";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import {
  getAnalyticsOverview,
  getPerformanceChart,
} from "../../services/analyticsService";

import type {
  AnalyticsOverview,
  PerformanceChartData,
} from "../../types/analytics";

const Analytics = () => {
  const [analytics, setAnalytics] = useState<AnalyticsOverview | null>(null);
  const [chartData, setChartData] = useState<PerformanceChartData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ---------------- FETCH ANALYTICS ----------------
  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await getAnalyticsOverview();
        const chart = await getPerformanceChart();
        setAnalytics(data);
        setChartData(chart);
      } catch (error: unknown) {
        console.error(error);
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Something went wrong while fetching data");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  // ---------------- LOADING STATE ----------------
  if (loading) {
    return (
      <div className="min-h-screen w-full bg-[#0b0f19] text-white flex flex-col items-center justify-center gap-3">
        <LuLoaderCircle className="w-10 h-10 text-violet-500 animate-spin" />
        <p className="text-sm font-semibold tracking-wider text-slate-400 uppercase">
          Assembling Metrics...
        </p>
      </div>
    );
  }

  // ---------------- ERROR STATE ----------------
  if (error) {
    return (
      <div className="min-h-screen w-full bg-[#0b0f19] text-white flex flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 text-2xl border border-red-500/20">
          <LuTriangleAlert />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-white">
            Failed to load analytics
          </h2>
          <p className="text-sm text-slate-400 max-w-sm">{error}</p>
        </div>
      </div>
    );
  }

  // ---------------- EMPTY STATE ----------------
  if (!analytics) {
    return (
      <div className="min-h-screen w-full bg-[#0b0f19] text-white flex items-center justify-center">
        <p className="text-sm font-medium text-slate-400">
          No telemetry data recorded yet.
        </p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full text-slate-100 p-6 sm:p-10 lg:p-12 overflow-x-hidden select-none">
      {/* Background Soft Glow Accents */}
      <div className="absolute top-[5%] left-[10%] w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-fuchsia-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-12">
        {/* HEADER SECTION */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-white/[0.05]">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 flex items-center justify-center shadow-inner">
              <LuChartSpline className="text-2xl text-violet-400" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-none">
                Analytics Dashboard
              </h1>
              <p className="text-slate-400 mt-2 text-sm sm:text-base font-normal">
                AI-powered analysis and systemic interview performance
                telemetry.
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.06] bg-white/[0.02] text-slate-400 text-xs font-semibold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />{" "}
            Live Metrics Engine
          </div>
        </header>

        {/* METRICS GRID SUMMARY */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnalyticsCard
            icon={<LuBrain className="text-violet-400" />}
            title="Total Interviews"
            value={analytics.totalInterviews}
            colorClass="from-violet-500/20 to-transparent"
          />
          <AnalyticsCard
            icon={<LuSparkles className="text-fuchsia-400" />}
            title="Questions Solved"
            value={analytics.totalQuestions}
            colorClass="from-fuchsia-500/20 to-transparent"
          />
          <AnalyticsCard
            icon={<LuChartSpline className="text-pink-400" />}
            title="Average Score"
            value={`${analytics.averageScore} / 10`}
            colorClass="from-pink-500/20 to-transparent"
          />
          <AnalyticsCard
            icon={<LuTrophy className="text-amber-400" />}
            title="Best Performance"
            value={`${analytics.bestScore} / 10`}
            colorClass="from-amber-500/20 to-transparent"
          />
        </section>

        {/* GRAPH VIEW PANEL */}
        <section className="relative rounded-3xl border border-white/[0.05] bg-slate-900/10 backdrop-blur-3xl p-6 sm:p-8 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.8)] overflow-hidden">
          {/* Internal ambient corner glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-violet-600/10 blur-3xl rounded-full pointer-events-none" />

          <div className="relative z-10 space-y-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Performance Trend
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1.5 font-normal">
                Visualizing runtime capability scales across cyclical historic
                evaluation runs.
              </p>
            </div>

            {/* LIVE RECHARTS INTERACTIVE CANVAS */}
            <div className="h-[280px] sm:h-[360px] lg:h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={chartData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="lineGlow" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="50%" stopColor="#d946ef" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="4 4"
                    stroke="#ffffff"
                    opacity={0.03}
                    vertical={false}
                  />

                  <XAxis
                    dataKey="date"
                    stroke="#64748b"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fontWeight: 500 }}
                    dy={12}
                  />

                  <YAxis
                    domain={[0, 10]}
                    stroke="#64748b"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fontWeight: 500 }}
                    dx={-8}
                  />

                  {/* Fully redesigned premium custom tooltip markup */}
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderRadius: "16px",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
                      padding: "12px 16px",
                    }}
                    itemStyle={{ color: "#f8fafc", fontWeight: 700 }}
                    labelStyle={{
                      color: "#94a3b8",
                      fontSize: "11px",
                      textTransform: "uppercase",
                      letterSpacing: "0.05",
                      fontWeight: 600,
                      marginBottom: "4px",
                    }}
                  />

                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="url(#lineGlow)"
                    strokeWidth={4}
                    dot={{
                      stroke: "#c084fc",
                      strokeWidth: 2,
                      fill: "#0b0f19",
                      r: 5,
                    }}
                    activeDot={{
                      stroke: "#f472b6",
                      strokeWidth: 2,
                      fill: "#ffffff",
                      r: 7,
                      strokeDasharray: "0",
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

// ---------------- SUB-COMPONENTS: INDIVIDUAL METRIC CARDS ----------------
interface AnalyticsCardProps {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  colorClass: string;
}

const AnalyticsCard = ({
  icon,
  title,
  value,
  colorClass,
}: AnalyticsCardProps) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/[0.04] bg-slate-900/20 backdrop-blur-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900/40 hover:border-white/[0.08] shadow-sm">
      {/* Background Soft Interactive Radial Glow */}
      <div
        className={`absolute -bottom-12 -right-12 w-28 h-28 bg-gradient-to-br ${colorClass} blur-2xl opacity-40 group-hover:opacity-70 rounded-full transition-opacity duration-300 pointer-events-none`}
      />

      <div className="relative z-10 flex flex-col justify-between h-full space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-slate-400/90">
            {title}
          </p>
          <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.03] border border-white/[0.05] text-lg group-hover:scale-110 group-hover:bg-white/[0.06] transition-all duration-300">
            {icon}
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight break-words">
          {value}
        </h2>
      </div>
    </div>
  );
};

export default Analytics;
