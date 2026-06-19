import { useEffect, useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type {
  DashboardStats,
  PerformanceTimelineItem,
} from "../../types/admin";
import { overviewPanelStyles } from "../../styles/AdminStyles";

type Props = {
  stats: DashboardStats;
  timeline: PerformanceTimelineItem[];
};

const statCards = [
  {
    label: "Total Sessions",
    key: "totalInterviews",
    color: "text-violet-600 dark:text-violet-400",
  },
  {
    label: "Questions Evaluated",
    key: "totalQuestions",
    color: "text-blue-600 dark:text-blue-400",
  },
  {
    label: "Average Platform Score",
    key: "averageScore",
    color: "text-emerald-600 dark:text-emerald-400",
    suffix: "/10",
  },
  {
    label: "Peak Performance",
    key: "bestScore",
    color: "text-fuchsia-600 dark:text-fuchsia-400",
    suffix: "/10",
  },
];

export const OverviewPanel = ({ stats, timeline }: Props) => {
  const [isDark, setIsDark] = useState(true);

  // Sync theme changes natively with Tailwind's class hook
  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  // Data Aggregation Layer: Groups multi-session days into a unified mathematical average
  const aggregatedTimeline = useMemo(() => {
    const groups: {
      [key: string]: { date: string; totalScore: number; count: number };
    } = {};

    timeline.forEach((item) => {
      if (!groups[item.date]) {
        groups[item.date] = { date: item.date, totalScore: 0, count: 0 };
      }
      groups[item.date].totalScore += item.averageScore;
      groups[item.date].count += 1;
    });

    return Object.values(groups).map((group) => ({
      date: group.date,
      averageScore: Number((group.totalScore / group.count).toFixed(1)),
    }));
  }, [timeline]);

  return (
    <div className={overviewPanelStyles.fadeIn}>
      {/* Stat Cards Matrix */}
      <div className={overviewPanelStyles.statsGrid}>
        {statCards.map((card) => (
          <div key={card.label} className={overviewPanelStyles.statCard}>
            <div className={overviewPanelStyles.statLabelWrapper}>
              <span className={overviewPanelStyles.statLabel}>
                {card.label}
              </span>
            </div>

            <span className={`${overviewPanelStyles.statValue} ${card.color}`}>
              {stats[card.key as keyof DashboardStats]}
              {card.suffix || ""}
            </span>
          </div>
        ))}
      </div>

      {/* Main Analytics Card Layout Block */}
      <div className={overviewPanelStyles.sectionCard}>
        <h3 className={overviewPanelStyles.sectionTitle}>
          Historical Scoring Trends by Role
        </h3>

        <div className={overviewPanelStyles.chartWrapper}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={aggregatedTimeline}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.08)"}
                vertical={false}
              />
              <XAxis
                dataKey="date"
                stroke={isDark ? "#64748b" : "#94a3b8"}
                tickLine={false}
                dy={10}
                style={{ fontSize: "12px" }}
              />
              <YAxis
                domain={[0, 10]}
                stroke={isDark ? "#64748b" : "#94a3b8"}
                tickLine={false}
                dx={-10}
                style={{ fontSize: "12px" }}
              />
              <Tooltip
                cursor={{
                  fill: isDark ? "rgba(255,255,255,0.02)" : "rgba(15,23,42,0.02)",
                }}
                contentStyle={{
                  backgroundColor: isDark ? "#0c1530" : "#ffffff",
                  borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(15,23,42,0.08)",
                  borderRadius: "12px",
                  color: isDark ? "#ffffff" : "#0f172a",
                  boxShadow: isDark ? "none" : "0 10px 15px -3px rgba(0,0,0,0.05)",
                }}
              />
              <Bar
                dataKey="averageScore"
                fill="url(#scoreGradient)"
                name="Avg Score"
                radius={[6, 6, 0, 0]}
                maxBarSize={50}
              />
              <defs>
                <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#d946ef" stopOpacity={0.1} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};