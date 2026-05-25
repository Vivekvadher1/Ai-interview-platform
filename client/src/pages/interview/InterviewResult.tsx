import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getInterviewResults } from "../../services/answerService";
import type { ResultData } from "../../types/result";

// ---------------- REUSABLE CORE STYLES ----------------
const styles = {
  layoutWrapper: "min-h-screen bg-[#040815] text-slate-100 px-4 py-8 sm:py-12 relative overflow-x-hidden select-none",
  glowLeft: "absolute top-1/4 left-[-20%] w-[600px] h-[600px] rounded-full bg-violet-600/5 blur-[160px] pointer-events-none",
  glowRight: "absolute bottom-1/4 right-[-20%] w-[600px] h-[600px] rounded-full bg-fuchsia-600/5 blur-[160px] pointer-events-none",
  container: "max-w-6xl mx-auto relative z-10 space-y-8",
  
  // Cards
  glassCard: "bg-gradient-to-br from-[#090f24]/90 via-[#060b1a]/95 to-[#030611] border border-white/[0.06] rounded-[32px] p-6 sm:p-10 shadow-[0_30px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl relative overflow-hidden",
  innerPanel: "rounded-2xl border border-slate-900 bg-slate-950/60 p-5 text-slate-200 leading-relaxed font-medium",
  feedbackPanel: "rounded-2xl border border-violet-500/10 bg-violet-500/5 p-5 text-slate-200 leading-relaxed",
  
  // Interactive Controls
  btnSecondary: "flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold bg-white/[0.02] border border-white/10 text-slate-300 hover:text-white hover:bg-white/[0.05] transition-all duration-200 active:scale-[0.98] w-full sm:w-auto",
  btnPrimary: "flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white transition-all duration-300 shadow-xl shadow-purple-500/10 active:scale-[0.98] w-full sm:w-auto",
  
  // Badges
  badgeViolet: "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-bold tracking-wide uppercase",
  badgeEmerald: "px-4 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm font-bold uppercase tracking-wider",
  badgeAmber: "px-4 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm font-bold uppercase tracking-wider",
  badgeRose: "px-4 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm font-bold uppercase tracking-wider",
};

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
    if (!results) return { label: "Average", badgeStyle: styles.badgeAmber };
    if (results.averageScore >= 8) {
      return { label: "Excellent Performance", badgeStyle: styles.badgeEmerald };
    }
    if (results.averageScore >= 6) {
      return { label: "Good Standing", badgeStyle: styles.badgeAmber };
    }
    return { label: "Needs Improvement", badgeStyle: styles.badgeRose };
  }, [results]);

  // ---------------- LOADING STATE ----------------
  if (loading) {
    return (
      <div className="min-h-screen bg-[#040815] flex flex-col items-center justify-center text-slate-400 gap-3">
        <div className="w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-sm font-medium tracking-wide animate-pulse">Compiling performance diagnostics...</span>
      </div>
    );
  }

  // ---------------- ERROR STATE ----------------
  if (error || !results) {
    return (
      <div className="min-h-screen bg-[#040815] text-slate-400 flex flex-col items-center justify-center font-medium gap-4">
        <div className="p-4 bg-rose-500/5 border border-rose-500/10 text-rose-400 rounded-2xl max-w-md text-center text-sm">
          {error || "No dynamic evaluation dataset discovered for this sequence tracker."}
        </div>
        <button onClick={() => navigate("/dashboard")} className={styles.btnSecondary}>
          Return to Hub
        </button>
      </div>
    );
  }

  return (
    <div className={styles.layoutWrapper}>
      <div className={styles.glowLeft} />
      <div className={styles.glowRight} />

      <div className={styles.container}>
        
        {/* HERO HEADER CARD */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={styles.glassCard}
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-fuchsia-500/[0.03] blur-3xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row gap-8 items-center justify-between relative z-10">
            <div className="text-center md:text-left space-y-4 max-w-2xl">
              <div className={styles.badgeViolet}>
                <svg className="w-3.5 h-3.5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                AI Evaluation Complete
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none">
                Performance Dashboard
              </h1>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-medium">
                Your structured interview framework metrics have been compiled, processed, and graded across four core functional paradigms.
              </p>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                <span className={performanceInfo.badgeStyle}>{performanceInfo.label}</span>
                <span className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase">
                  Matrix Reference: ID-{id?.slice(0, 6)}
                </span>
              </div>
            </div>

            {/* VISUAL DIAL METRIC RING */}
            <div className="relative shrink-0 flex items-center justify-center p-2 rounded-full border border-white/[0.03] bg-white/[0.01]">
              <div className="w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] rounded-full bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 p-[3px] flex items-center justify-center shadow-[0_0_50px_rgba(139,92,246,0.15)] animate-fade-in">
                <div className="w-full h-full rounded-full bg-[#050918] flex flex-col items-center justify-center">
                  <span className="text-slate-500 text-[11px] font-bold uppercase tracking-widest">Final Score</span>
                  <span className="text-5xl sm:text-6xl font-black text-white font-mono mt-1 tracking-tighter">
                    {results.averageScore}
                  </span>
                  <span className="text-slate-500 text-xs font-semibold mt-1">out of 10</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* HIGH-LEVEL DIAGNOSTIC TELEMETRY */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <StatCard title="Total Evaluation Targets" value={results.totalQuestions} label="Active Questions" variant="violet" />
          <StatCard title="Accumulated Vector" value={results.totalScore} label="Raw Target Score" variant="fuchsia" />
          <StatCard title="Calculated Component" value={`${results.averageScore} / 10`} label="Aggregated Value" variant="emerald" />
        </div>

        {/* QUESTIONS & FEEDBACK TIMELINE */}
        <div className="space-y-6 pt-4">
          <div className="border-b border-white/[0.04] pb-4">
            <h2 className="text-xl font-bold text-white tracking-tight">Granular Review Nodes</h2>
            <p className="text-xs text-slate-500 mt-1">Deep analysis metrics segmented per interview question prompt target.</p>
          </div>

          {results.answers.map((item, index) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className={styles.glassCard}
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-white/[0.04]">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center font-mono text-sm font-black text-violet-400 shrink-0 mt-1">
                    {index + 1}
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-violet-400 uppercase tracking-widest block">Evaluation Stream</span>
                    <h3 className="text-base sm:text-lg font-bold leading-snug text-slate-100">
                      {item.question.question}
                    </h3>
                  </div>
                </div>

                {/* SINGLE QUESTION SCORE INDEX */}
                <div className={`p-3 rounded-xl border text-center shrink-0 min-w-[100px] ${
                  item.score >= 7 
                    ? "bg-emerald-500/5 border-emerald-500/10 text-emerald-400" 
                    : "bg-amber-500/5 border-amber-500/10 text-amber-400"
                }`}>
                  <span className="block text-[10px] font-bold uppercase tracking-wider opacity-60">Score Scale</span>
                  <span className="text-2xl font-black font-mono block mt-0.5">{item.score}<span className="text-xs opacity-50 font-normal">/10</span></span>
                </div>
              </div>

              {/* USER RESPONSE TERMINAL LOOKUP */}
              <div className="mt-5 space-y-2">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Your Recorded Submission</h4>
                <div className={styles.innerPanel}>
                  <p className="whitespace-pre-wrap text-sm sm:text-base font-medium leading-relaxed text-slate-300">{item.answer || "No prompt feedback provided by applicant user context."}</p>
                </div>
              </div>

              {/* SYSTEM AI DIAGNOSTIC MATRIX FEEDBACK */}
              <div className="mt-5 space-y-2">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  Target Artificial Diagnostics
                </h4>
                <div className={styles.feedbackPanel}>
                  <p className="text-sm font-medium leading-relaxed text-slate-300">{item.feedback}</p>
                </div>
              </div>

              {/* CORE METRICS LABELS HORIZONTAL SPLIT */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mt-6">
                <SkillCard title="Communication" value={item.communication} />
                <SkillCard title="Technical Depth" value={item.technicalKnowledge} />
                <SkillCard title="Problem Vector" value={item.problemSolving} />
                <SkillCard title="Confidence Level" value={item.confidence} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* BOTTOM GLOBAL ROUTING REDIRECT BUTTON CONSOLE */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-white/[0.04]">
          <button onClick={() => navigate("/dashboard")} className={styles.btnSecondary}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
            <span>Back to Dashboard</span>
          </button>
          <button onClick={() => navigate("/interview")} className={styles.btnPrimary}>
            <span>Initialize New Evaluation</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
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
    violet: "bg-violet-500/10 border-violet-500/20 text-violet-400",
    fuchsia: "bg-fuchsia-500/10 border-fuchsia-500/20 text-fuchsia-400",
    emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
  };

  return (
    <div className={styles.glassCard.replace("p-6 sm:p-10", "p-6")}>
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">{title}</span>
          <h2 className="text-3xl font-black font-mono text-white tracking-tight">{value}</h2>
        </div>
        <div className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border font-mono ${colorMap[variant]}`}>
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
  // Compute progress bar color metrics contextually
  const meterColor = value >= 8 ? "bg-emerald-500" : value >= 6 ? "bg-amber-500" : "bg-rose-500";
  
  return (
    <div className="rounded-xl border border-white/[0.04] bg-slate-950/40 p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-400 truncate">{title}</span>
        <span className="text-xs font-bold font-mono text-slate-200 shrink-0">{value}/10</span>
      </div>
      <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/[0.01]">
        <div style={{ width: `${value * 10}%` }} className={`h-full rounded-full transition-all duration-500 ${meterColor}`} />
      </div>
    </div>
  );
};

export default InterviewResult;