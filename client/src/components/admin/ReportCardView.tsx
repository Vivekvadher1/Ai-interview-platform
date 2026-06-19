import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import type { CandidateReport } from "../../types/admin";
import { reportCardStyles, scoreDonutStyles } from "../../styles/AdminStyles";

type Props = {
  reportData: CandidateReport;
  onBack: () => void;
};

const ScoreDonut = ({
  name,
  score,
  color,
  isDark,
}: {
  name: string;
  score: number;
  color: string;
  isDark: boolean;
}) => {
  const validScore = typeof score === "number" ? score : 0;
  const data = [
    { value: validScore },
    { value: Math.max(0, 10 - validScore) },
  ];

  return (
    <div className={scoreDonutStyles.wrapper}>
      <div className={scoreDonutStyles.chart}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius="75%"
              outerRadius="90%"
              startAngle={90}
              endAngle={-270}
              stroke="none"
            >
              <Cell fill={color} />
              {/* 💡 FIX: Empty track is dark grey/white or soft slate depending on active layout */}
              <Cell fill={isDark ? "rgba(255,255,255,0.05)" : "rgba(15,23,42,0.08)"} />
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        <div className={scoreDonutStyles.center}>
          <span className={scoreDonutStyles.score}>{validScore}</span>
          <span className={scoreDonutStyles.scoreLabel}>/10</span>
        </div>
      </div>
      <span className={scoreDonutStyles.metricName}>{name}</span>
    </div>
  );
};

export const ReportCardView = ({ reportData, onBack }: Props) => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const skills = reportData?.skillBreakdown || {
    technicalKnowledge: 0,
    problemSolving: 0,
    communication: 0,
    confidence: 0,
  };

  const metrics = [
    { name: "Technical Mastery", score: skills.technicalKnowledge, color: "#a855f7" },
    { name: "Problem Solving", score: skills.problemSolving, color: "#d946ef" },
    { name: "Communication", score: skills.communication, color: "#3b82f6" },
    { name: "Confidence Vector", score: skills.confidence, color: "#6366f1" },
  ];

  const isExcellent = reportData?.performanceLevel === "Excellent";

  return (
    <div className={reportCardStyles.wrapper}>
      <div className={reportCardStyles.header}>
        <button onClick={onBack} className={reportCardStyles.backButton}>
          ← Queue
        </button>

        <span className={`${reportCardStyles.badge} ${isExcellent ? reportCardStyles.excellentBadge : reportCardStyles.defaultBadge}`}>
          Tier: {reportData?.performanceLevel || "Pending"}
        </span>
      </div>

      <div className={reportCardStyles.contentGrid}>
        <div className={reportCardStyles.competencyPanel}>
          <h4 className={reportCardStyles.sectionTitle}>Core Competency Matrix</h4>
          <div className={reportCardStyles.metricsGrid}>
            {metrics.map((metric, index) => (
              <ScoreDonut
                key={index}
                name={metric.name}
                score={metric.score}
                color={metric.color}
                isDark={isDark}
              />
            ))}
          </div>
        </div>

        <div className={reportCardStyles.rightColumn}>
          <div className={reportCardStyles.infoCard}>
            <h4 className={reportCardStyles.strengthsTitle}>Primary Strengths Profile</h4>
            <div className={reportCardStyles.listContainer}>
              {reportData?.strengths?.length ? (
                reportData.strengths.map((strength, i) => (
                  <span key={i} className={reportCardStyles.strengthItem}>
                    {strength}
                  </span>
                ))
              ) : (
                <span className={reportCardStyles.emptyText}>No explicit strengths listed.</span>
              )}
            </div>
          </div>

          <div className={reportCardStyles.infoCard}>
            <h4 className={reportCardStyles.weaknessesTitle}>Identified Weaknesses</h4>
            <div className={reportCardStyles.listContainer}>
              {reportData?.weaknesses?.length ? (
                reportData.weaknesses.map((weakness, i) => (
                  <span key={i} className={reportCardStyles.weaknessItem}>
                    {weakness}
                  </span>
                ))
              ) : (
                <span className={reportCardStyles.emptyText}>No major improvement vectors detected.</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={reportCardStyles.recommendationCard}>
        <h4 className={reportCardStyles.recommendationTitle}>AI Evaluator Guidance</h4>
        <p className={reportCardStyles.recommendationText}>
          {reportData?.recommendations?.[0] || "No dynamic evaluations provided for this session context."}
        </p>
      </div>
    </div>
  );
};