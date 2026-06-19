import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getInterviewResults } from "../../services/answerService";
import type { ResultData } from "../../types/result";
import { ResultsSyles } from "../../styles/InterviewStyles";

const InterviewResult = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [results, setResults] = useState<ResultData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ---------------- FETCH RESULTS ----------------
  useEffect(() => {
    const fetchResults = async () => {
      try {
        if (!id) return;
        const data = await getInterviewResults(id);
        setResults(data);
      } catch (err: unknown) {
        console.error(err);
        setError(err instanceof Error ? err.message : "Failed to load evaluation diagnostics");
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [id]);

  // ---------------- PERFORMANCE ----------------
  const performanceInfo = useMemo(() => {
    if (!results) return { label: "Average", badgeStyle: ResultsSyles.badgeAmber };
    if (results.averageScore >= 8) {
      return { label: "Excellent Performance", badgeStyle: ResultsSyles.badgeEmerald };
    }
    if (results.averageScore >= 6) {
      return { label: "Good Standing", badgeStyle: ResultsSyles.badgeAmber };
    }
    return { label: "Needs Improvement", badgeStyle: ResultsSyles.badgeRose };
  }, [results]);

  // ---------------- LOADING STATE ----------------
  if (loading) {
    return (
      <div className={ResultsSyles.loaderContainer}>
        <div className={ResultsSyles.loaderSpinner} />
        <span className={ResultsSyles.loaderText}>Compiling performance diagnostics...</span>
      </div>
    );
  }

  // ---------------- ERROR STATE ----------------
  if (error || !results) {
    return (
      <div className={ResultsSyles.errorContainer}>
        <div className={ResultsSyles.errorPanel}>
          {error || "No dynamic evaluation dataset discovered for this sequence tracker."}
        </div>
        <button onClick={() => navigate("/dashboard")} className={ResultsSyles.btnSecondary}>
          Return to Hub
        </button>
      </div>
    );
  }

  return (
    <div className={ResultsSyles.layoutWrapper}>
      <div className={ResultsSyles.glowLeft} />
      <div className={ResultsSyles.glowRight} />

      <div className={ResultsSyles.container}>

        {/* HERO HEADER CARD */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={ResultsSyles.glassCard}
        >
          <div className={ResultsSyles.heroCardMeshGlow} />

          <div className={ResultsSyles.heroCardContentLayout}>
            <div className={ResultsSyles.heroCardTextGroup}>
              <div className={ResultsSyles.badgeViolet}>
                <svg className="w-3.5 h-3.5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                AI Evaluation Complete
              </div>
              <h1 className={ResultsSyles.heroCardTitle}>
                Performance Dashboard
              </h1>
              <p className={ResultsSyles.heroCardDesc}>
                Your structured interview framework metrics have been compiled, processed, and graded across four core functional paradigms.
              </p>

              <div className={ResultsSyles.heroCardBadgeWrapper}>
                <span className={performanceInfo.badgeStyle}>{performanceInfo.label}</span>
                <span className={ResultsSyles.heroCardMetaReference}>
                  Matrix Reference: ID-{id?.slice(0, 6)}
                </span>
              </div>
            </div>

            {/* VISUAL DIAL METRIC RING */}
            <div className={ResultsSyles.dialRingOuterFrame}>
              <div className={ResultsSyles.dialRingGlowMesh}>
                <div className={ResultsSyles.dialRingInnerCore}>
                  <span className={ResultsSyles.dialRingLabel}>Final Score</span>
                  <span className={ResultsSyles.dialRingScoreValue}>
                    {results.averageScore}
                  </span>
                  <span className={ResultsSyles.dialRingScoreScale}>out of 10</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* HIGH-LEVEL DIAGNOSTIC TELEMETRY */}
        <div className={ResultsSyles.statsGrid}>
          <StatCard title="Total Evaluation Targets" value={results.totalQuestions} label="Active Questions" variant="violet" />
          <StatCard title="Accumulated Vector" value={results.totalScore} label="Raw Target Score" variant="fuchsia" />
          <StatCard title="Calculated Component" value={`${results.averageScore} / 10`} label="Aggregated Value" variant="emerald" />
        </div>

        {/* QUESTIONS & FEEDBACK TIMELINE */}
        <div className={ResultsSyles.timelineSectionWrapper}>
          <div className={ResultsSyles.timelineHeaderLayout}>
            <h2 className={ResultsSyles.timelineSectionTitle}>Granular Review Nodes</h2>
            <p className={ResultsSyles.timelineSectionDesc}>Deep analysis metrics segmented per interview question prompt target.</p>
          </div>

          {results.answers.map((item, index) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className={ResultsSyles.glassCard}
            >
              <div className={ResultsSyles.nodeQuestionHeader}>
                <div className={ResultsSyles.nodeQuestionLayout}>
                  <div className={ResultsSyles.nodeIndexBadge}>
                    {index + 1}
                  </div>
                  <div className="space-y-1">
                    <span className={ResultsSyles.nodeMetaLabel}>Evaluation Stream</span>
                    <h3 className={ResultsSyles.nodeQuestionTitle}>
                      {item.question.question}
                    </h3>
                  </div>
                </div>

                {/* SINGLE QUESTION SCORE INDEX */}
                <div className={ResultsSyles.nodeScoreBadge(item.score >= 7)}>
                  <span className={ResultsSyles.nodeScoreScaleLabel}>Score Scale</span>
                  <span className={ResultsSyles.nodeScoreValueText}>
                    {item.score}
                    <span className={ResultsSyles.nodeScoreSubScale}>/10</span>
                  </span>
                </div>
              </div>

              {/* USER RESPONSE TERMINAL LOOKUP */}
              <div className={ResultsSyles.terminalPanelWrapper}>
                <h4 className={ResultsSyles.terminalPanelLabel}>Your Recorded Submission</h4>
                <div className={ResultsSyles.innerPanel}>
                  <p className={ResultsSyles.terminalPanelText}>
                    {item.answer || "No prompt feedback provided by applicant user context."}
                  </p>
                </div>
              </div>

              {/* SYSTEM AI DIAGNOSTIC MATRIX FEEDBACK */}
              <div className={ResultsSyles.terminalPanelWrapper}>
                <h4 className={ResultsSyles.terminalPanelLabelWithIcon}>
                  <svg className="w-3.5 h-3.5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Target Artificial Diagnostics
                </h4>
                <div className={ResultsSyles.feedbackPanel}>
                  <p className={ResultsSyles.terminalPanelText}>{item.feedback}</p>
                </div>
              </div>

              {/* CORE METRICS LABELS HORIZONTAL SPLIT */}
              <div className={ResultsSyles.skillCardsSplitGrid}>
                <SkillCard title="Communication" value={item.communication} />
                <SkillCard title="Technical Depth" value={item.technicalKnowledge} />
                <SkillCard title="Problem Vector" value={item.problemSolving} />
                <SkillCard title="Confidence Level" value={item.confidence} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* BOTTOM GLOBAL ROUTING REDIRECT BUTTON CONSOLE */}
        <div className={ResultsSyles.routingFooterActionRow}>
          <button onClick={() => navigate("/dashboard")} className={ResultsSyles.btnSecondary}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>Back to Dashboard</span>
          </button>
          <button onClick={() => navigate("/interview")} className={ResultsSyles.btnPrimary}>
            <span>Initialize New Evaluation</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
};

// ---------------- SUB-COMPONENT STAT CARD ----------------
interface StatCardProps {
  title: string;
  value: string | number;
  label: string;
  variant: "violet" | "fuchsia" | "emerald";
}

const StatCard = ({ title, value, label, variant }: StatCardProps) => {
  const colorMap = {
    violet: ResultsSyles.statBadgeViolet,
    fuchsia: ResultsSyles.statBadgeFuchsia,
    emerald: ResultsSyles.statBadgeEmerald,
  };

  return (
    <div className={ResultsSyles.statCardBox}>
      <div className={ResultsSyles.statCardInnerFlex}>
        <div className="space-y-1">
          <span className={ResultsSyles.statCardLabelTitle}>{title}</span>
          <h2 className={ResultsSyles.statCardValueText}>{value}</h2>
        </div>
        <div className={`${ResultsSyles.statCardVariantBadgeBase} ${colorMap[variant]}`}>
          {label}
        </div>
      </div>
    </div>
  );
};

// ---------------- SUB-COMPONENT SKILL VECTOR CARD ----------------
interface SkillCardProps {
  title: string;
  value: number;
}

const SkillCard = ({ title, value }: SkillCardProps) => {
  const meterColor = value >= 8
    ? ResultsSyles.meterColorEmerald
    : value >= 6
      ? ResultsSyles.meterColorAmber
      : ResultsSyles.meterColorRose;

  return (
    <div className={ResultsSyles.skillCardContainer}>
      <div className={ResultsSyles.skillCardHeader}>
        <span className={ResultsSyles.skillCardTitle}>{title}</span>
        <span className={ResultsSyles.skillCardScoreText}>{value}/10</span>
      </div>
      <div className={ResultsSyles.skillCardProgressTrack}>
        <div
          style={{ width: `${value * 10}%` }}
          className={`${ResultsSyles.skillCardProgressBar} ${meterColor}`}
        />
      </div>
    </div>
  );
};

export default InterviewResult;