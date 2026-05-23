import { useEffect, useState } from "react";

import {
  LuChartSpline,
  LuBrain,
  LuSparkles,
  LuTrophy,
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
  const [analytics, setAnalytics] =
    useState<AnalyticsOverview | null>(null);

  const [chartData, setChartData] =
    useState<PerformanceChartData[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  // ---------------- FETCH ANALYTICS ----------------

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data =
          await getAnalyticsOverview();

        const chart =
          await getPerformanceChart();

        setAnalytics(data);

        setChartData(chart);
      } catch (error: unknown) {
        console.log(error);

        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  // ---------------- LOADING ----------------

  if (loading) {
    return (
      <div
        className="
          min-h-screen
          bg-slate-950
          text-white
          flex
          items-center
          justify-center
        "
      >
        Loading analytics...
      </div>
    );
  }

  // ---------------- ERROR ----------------

  if (error) {
    return (
      <div
        className="
          min-h-screen
          bg-slate-950
          text-white
          flex
          items-center
          justify-center
          px-4
          text-center
        "
      >
        {error}
      </div>
    );
  }

  // ---------------- EMPTY ----------------

  if (!analytics) {
    return (
      <div
        className="
          min-h-screen
          bg-slate-950
          text-white
          flex
          items-center
          justify-center
        "
      >
        No analytics found.
      </div>
    );
  }

  return (
    <div
      className="
        min-h-screen
        bg-slate-950
        text-white
        px-3
        sm:px-4
        py-6
        sm:py-10
        overflow-x-hidden
      "
    >
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}

        <div className="mb-10">
          <div
            className="
              flex
              flex-col
              sm:flex-row
              sm:items-center
              gap-4
            "
          >
            {/* ICON */}

            <div
              className="
                w-14 h-14
                sm:w-16 sm:h-16

                rounded-3xl

                bg-purple-500/20

                flex
                items-center
                justify-center
              "
            >
              <LuChartSpline
                className="
                  text-2xl
                  sm:text-3xl
                  text-purple-400
                "
              />
            </div>

            {/* TITLE */}

            <div>
              <h1
                className="
                  text-3xl
                  sm:text-4xl
                  lg:text-5xl

                  font-black
                  leading-tight
                "
              >
                Analytics Dashboard
              </h1>

              <p
                className="
                  text-slate-400
                  mt-2

                  text-sm
                  sm:text-base
                  lg:text-lg
                "
              >
                AI-powered interview performance overview
              </p>
            </div>
          </div>
        </div>

        {/* STATS */}

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-4
            gap-5
          "
        >
          <AnalyticsCard
            icon={<LuBrain />}
            title="Total Interviews"
            value={analytics.totalInterviews}
          />

          <AnalyticsCard
            icon={<LuSparkles />}
            title="Questions Solved"
            value={analytics.totalQuestions}
          />

          <AnalyticsCard
            icon={<LuChartSpline />}
            title="Average Score"
            value={`${analytics.averageScore}/10`}
          />

          <AnalyticsCard
            icon={<LuTrophy />}
            title="Best Score"
            value={`${analytics.bestScore}/10`}
          />
        </div>

        {/* PERFORMANCE CHART */}

        <div
          className="
            mt-10

            rounded-3xl

            border border-slate-800

            bg-slate-900/70

            backdrop-blur-xl

            p-4
            sm:p-6
            lg:p-8
          "
        >

          {/* BACKGROUND GLOW */}

          <div
            className="
      absolute
      -top-24
      right-0

      w-72
      h-72

      bg-purple-500/10

      rounded-full

      blur-3xl
    "
          />

          <div
            className="
      absolute
      bottom-0
      left-0

      w-72
      h-72

      bg-fuchsia-500/10

      rounded-full

      blur-3xl
    "
          />
          {/* HEADER */}

          <div className="mb-8">
            <h2
              className="
                text-2xl
                sm:text-3xl

                font-black
              "
            >
              Performance Trend
            </h2>

            <p
              className="
                text-slate-400
                mt-2

                text-sm
                sm:text-base
              "
            >
              Track your interview performance over time
            </p>
          </div>

          {/* CHART */}

          <div
            className="
              h-[280px]
              sm:h-[350px]
              lg:h-[420px]
            "
          >
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <LineChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1e293b"
                />

                <XAxis
                  dataKey="date"
                  stroke="#94a3b8"
                  tick={{ fontSize: 12 }}
                />

                <YAxis
                  domain={[0, 10]}
                  stroke="#94a3b8"
                  tick={{ fontSize: 12 }}
                />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#a855f7"
                  strokeWidth={4}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------- CARD ----------------

interface AnalyticsCardProps {
  icon: React.ReactNode;

  title: string;

  value: string | number;
}

const AnalyticsCard = ({
  icon,
  title,
  value,
}: AnalyticsCardProps) => {
  return (
    <div
      className="
        relative
        overflow-hidden

        rounded-3xl

        border border-slate-800

        bg-slate-900/70

        backdrop-blur-xl

        p-5
        sm:p-6
        lg:p-7

        transition-all
        duration-300

        hover:border-purple-500/30
        hover:-translate-y-1
      "
    >
      {/* GLOW */}

      <div
        className="
          absolute
          top-0
          right-0

          w-32 h-32

          bg-purple-500/10

          rounded-full

          blur-3xl
        "
      />

      <div className="relative z-10">
        {/* ICON */}

        <div
          className="
            w-14 h-14

            rounded-2xl

            bg-purple-500/10

            border border-purple-500/20

            flex
            items-center
            justify-center

            text-purple-400
            text-2xl

            mb-6
          "
        >
          {icon}
        </div>

        {/* TITLE */}

        <p
          className="
            text-slate-400
            text-sm
            sm:text-base
          "
        >
          {title}
        </p>

        {/* VALUE */}

        <h2
          className="
            text-3xl
            sm:text-4xl
            lg:text-5xl

            font-black

            mt-4

            break-words
          "
        >
          {value}
        </h2>
      </div>
    </div>
  );
};

export default Analytics;