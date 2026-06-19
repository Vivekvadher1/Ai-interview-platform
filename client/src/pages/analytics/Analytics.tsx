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
import { AnalyticsStyles, CHART_TOOLTIP_STYLES  } from "../../styles/AnalyticsStyles";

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
      <div className={AnalyticsStyles.loaderWrapper}>
        <LuLoaderCircle className={AnalyticsStyles.loaderIcon} />
        <p className={AnalyticsStyles.loaderText}>
          Assembling Metrics...
        </p>
      </div>
    );
  }

  // ---------------- ERROR STATE ----------------
  if (error) {
    return (
      <div className={AnalyticsStyles.errorWrapper}>
        <div className={AnalyticsStyles.errorIconBox}>
          <LuTriangleAlert />
        </div>
        <div className="space-y-1">
          <h2 className={AnalyticsStyles.errorTitle}>
            Failed to load analytics
          </h2>
          <p className={AnalyticsStyles.errorDesc}>{error}</p>
        </div>
      </div>
    );
  }

  // ---------------- EMPTY STATE ----------------
  if (!analytics) {
    return (
      <div className={AnalyticsStyles.emptyStateWrapper}>
        <p className={AnalyticsStyles.emptyStateText}>
          No telemetry data recorded yet.
        </p>
      </div>
    );
  }

  return (
    <div className={AnalyticsStyles.pageWrapper}>
      {/* Background Soft Glow Accents */}
      <div className={AnalyticsStyles.bgGlowTop} />
      <div className={AnalyticsStyles.bgGlowBottom} />

      <div className={AnalyticsStyles.contentContainer}>
        {/* HEADER SECTION */}
        <header className={AnalyticsStyles.header}>
          <div className="flex items-center gap-4">
            <div className={AnalyticsStyles.headerIconContainer}>
              <LuChartSpline className={AnalyticsStyles.headerIcon} />
            </div>
            <div>
              <h1 className={AnalyticsStyles.headerTitle}>
                Analytics Dashboard
              </h1>
              <p className={AnalyticsStyles.headerSubtitle}>
                AI-powered analysis and systemic interview performance telemetry.
              </p>
            </div>
          </div>
          <div className={AnalyticsStyles.liveEngineBadge}>
            <span className={AnalyticsStyles.liveEngineDot} />{" "}
            Live Metrics Engine
          </div>
        </header>

        {/* METRICS GRID SUMMARY */}
        <section className={AnalyticsStyles.metricsGrid}>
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
        <section className={AnalyticsStyles.chartSection}>
          {/* Internal ambient corner glow */}
          <div className={AnalyticsStyles.chartCornerGlow} />

          <div className="relative z-10 space-y-8">
            <div>
              <h2 className={AnalyticsStyles.chartTitle}>
                Performance Trend
              </h2>
              <p className={AnalyticsStyles.chartSubtitle}>
                Visualizing runtime capability scales across cyclical historic evaluation runs.
              </p>
            </div>

            {/* LIVE RECHARTS INTERACTIVE CANVAS */}
            <div className={AnalyticsStyles.chartCanvasContainer}>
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

                  <Tooltip
                    contentStyle={CHART_TOOLTIP_STYLES.container}
                    itemStyle={CHART_TOOLTIP_STYLES.item}
                    labelStyle={CHART_TOOLTIP_STYLES.label}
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
    <div className={AnalyticsStyles.cardWrapper}>
      <div
        className={`absolute -bottom-12 -right-12 w-28 h-28 bg-gradient-to-br ${colorClass} blur-2xl opacity-40 group-hover:opacity-70 rounded-full transition-opacity duration-300 pointer-events-none`}
      />

      <div className={AnalyticsStyles.cardContent}>
        <div className={AnalyticsStyles.cardHeader}>
          <p className={AnalyticsStyles.cardTitle}>
            {title}
          </p>
          <div className={AnalyticsStyles.cardIconContainer}>
            {icon}
          </div>
        </div>

        <h2 className={AnalyticsStyles.cardValue}>
          {value}
        </h2>
      </div>
    </div>
  );
};



export default Analytics;