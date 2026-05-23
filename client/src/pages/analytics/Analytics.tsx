import { useEffect, useState } from "react";


import {
  LuChartSpline,
  LuBrain,
  LuSparkles,
  LuTrophy,
} from "react-icons/lu";

import { getAnalyticsOverview } from "../../services/analyticsService";

import type { AnalyticsOverview } from "../../types/analytics";

const Analytics = () => {
  const [analytics, setAnalytics] =
    useState<AnalyticsOverview | null>(null);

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

        setAnalytics(data);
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
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading analytics...
      </div>
    );
  }

  // ---------------- ERROR ----------------

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        {error}
      </div>
    );
  }

  // ---------------- EMPTY ----------------

  if (!analytics) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        No analytics found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}

        <div className="mb-10">
          <div className="flex items-center gap-4">
            <div
              className="
                w-16 h-16
                rounded-3xl
                bg-purple-500/20
                flex items-center justify-center
              "
            >
              <LuChartSpline className="text-3xl text-purple-400" />
            </div>

            <div>
              <h1 className="text-5xl font-black">
                Analytics Dashboard
              </h1>

              <p className="text-slate-400 mt-2 text-lg">
                AI-powered interview performance overview
              </p>
            </div>
          </div>
        </div>

        {/* STATS */}

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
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
      </div>
    </div>
  );
};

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

        p-7

        transition-all duration-300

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

            flex items-center justify-center

            text-purple-400
            text-2xl

            mb-6
          "
        >
          {icon}
        </div>

        {/* TITLE */}

        <p className="text-slate-400">
          {title}
        </p>

        {/* VALUE */}

        <h2
          className="
            text-5xl

            font-black

            mt-4
          "
        >
          {value}
        </h2>
      </div>
    </div>
  );
};

export default Analytics;