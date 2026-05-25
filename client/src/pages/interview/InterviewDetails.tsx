import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { LuBrain, LuClock3, LuSparkles, LuCalendarDays, LuArrowRight } from "react-icons/lu";
import { getInterviewById, getInterviewQuestions } from "../../services/interviewService";
import { generateQuestions } from "../../services/aiService";
import type { Question } from "../../types/question";
import Button from "../../components/ui/Button";
import { showErrorToast, showSuccessToast } from "../../utils/toast";

interface Interview {
  _id: string;
  role: string;
  difficulty: string;
  experience: number;
  technologies: string[];
  createdAt: string;
}

// Reusable Tailwind Styling Sheets for clean templates and quick changes
const styles = {
  container: "relative min-h-screen bg-[#040815] text-slate-100 pb-16 overflow-x-hidden select-none",
  globalGlowLeft: "absolute top-0 left-[-10%] w-[500px] h-[500px] rounded-full bg-fuchsia-500/5 blur-[130px] opacity-60 pointer-events-none",
  globalGlowRight: "absolute bottom-10 right-[-10%] w-[600px] h-[600px] rounded-full bg-violet-600/5 blur-[150px] opacity-60 pointer-events-none",
  contentBounds: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 space-y-12",
  
  // Hero Section Panels
  heroCard: "relative overflow-hidden rounded-[32px] sm:rounded-[40px] border border-white/[0.06] bg-gradient-to-br from-slate-900/80 via-[#0a122c]/90 to-[#050b1a] backdrop-blur-2xl p-6 sm:p-10 lg:p-12 shadow-[0_30px_70px_rgba(0,0,0,0.6)]",
  heroMeshGlow: "absolute top-[-100px] right-[-50px] w-[350px] h-[350px] rounded-full bg-gradient-to-br from-violet-500/10 to-fuchsia-500/25 blur-[100px] pointer-events-none",
  pillBadge: "inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/10 text-violet-300 text-xs sm:text-sm font-semibold backdrop-blur-md shadow-lg shadow-violet-500/5 animate-pulse",
  
  // Interactive Pill Tags
  techTag: "group relative overflow-hidden px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md text-sm font-medium text-slate-300 hover:text-white hover:border-violet-500/40 hover:-translate-y-0.5 transition-all duration-300",
  techTagGlow: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10",
  
  // Section Blocks
  sectionTitle: "text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white",
  sectionDesc: "text-sm sm:text-base text-slate-400 mt-2 font-medium max-w-xl",
  
  // Interactive Lists & Question Items
  questionCard: "group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.05] bg-[#090f24]/80 backdrop-blur-xl p-5 sm:p-7 flex flex-col sm:flex-row items-start gap-4 sm:gap-6 transition-all duration-500 hover:border-violet-500/30 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(139,92,246,0.12)]",
  questionIndexBox: "w-11 h-11 sm:w-14 sm:h-14 shrink-0 rounded-xl sm:rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 flex items-center justify-center text-base sm:text-lg font-black text-white shadow-lg shadow-violet-500/20"
};

const InterviewDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [interview, setInterview] = useState<Interview | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchInterview = async () => {
      try {
        if (!id) return;
        const interviewData = await getInterviewById(id);
        setInterview(interviewData);

        const existingQuestions = await getInterviewQuestions(id);
        setQuestions(existingQuestions);
      } catch (error) {
        console.error("Error retrieving assessment parameters:", error);
      }
    };
    fetchInterview();
  }, [id]);

  const handleGenerateQuestions = async () => {
    try {
      if (!id) return;
      setLoading(true);
      const data = await generateQuestions(id);
      setQuestions(data);
      showSuccessToast("AI questions generated successfully ✨");
    } catch (error) {
      console.error(error);
      showErrorToast("Failed to generate questions");
    } finally {
      setLoading(false);
    }
  };

  // Full Screen Skeleton Loader
  if (!interview) {
    return (
      <div className="flex items-center justify-center min-h-[80vh] bg-[#040815]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-2xl border border-violet-500/30 bg-violet-500/10 flex items-center justify-center animate-spin">
            <LuSparkles className="text-2xl text-violet-400" />
          </div>
          <p className="text-slate-400 font-medium tracking-wide animate-pulse">Loading Simulation Environment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.globalGlowLeft} />
      <div className={styles.globalGlowRight} />

      <div className={styles.contentBounds}>
        
        {/* HERO HEADER REGION */}
        <div className={styles.heroCard}>
          <div className={styles.heroMeshGlow} />

          <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-8 xl:gap-12 relative z-10">
            {/* Core Assessment Content */}
            <div className="flex flex-col justify-between">
              <div>
                <div className={styles.pillBadge}>
                  <LuSparkles />
                  <span>AI Interactive Assessment</span>
                </div>

                <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-none">
                  {interview.role}
                </h1>

                <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-400 max-w-2xl font-medium leading-relaxed">
                  Personalized AI interview preparation environment featuring production-grade core technical challenges, evaluation metrics, and comprehensive post-session telemetry.
                </p>
              </div>

              {/* Dynamic Technologies Segment */}
              <div className="mt-8 lg:mt-12">
                <p className="text-xs uppercase font-bold tracking-[0.2em] text-slate-500 mb-4">
                  Target Stack Focus
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {interview.technologies.map((tech) => (
                    <div key={tech} className={styles.techTag}>
                      <div className={styles.techTagGlow} />
                      <span className="relative z-10">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Config Side Panels */}
            <div className="flex xl:flex-col gap-4 overflow-x-auto pb-2 xl:pb-0 xl:overflow-visible scrollbar-none snap-x">
              <MiniCard icon={<LuBrain />} title="Difficulty Status" value={interview.difficulty} />
              <MiniCard icon={<LuClock3 />} title="Experience Tier" value={`${interview.experience} Years`} />
              <MiniCard icon={<LuCalendarDays />} title="Generated Timeline" value={new Date(interview.createdAt).toLocaleDateString()} />
            </div>
          </div>
        </div>

        {/* INTERVIEW TEST QUESTIONS CONSOLE */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 border-b border-white/[0.04] pb-6">
            <div>
              <h2 className={styles.sectionTitle}>AI Evaluation Parameters</h2>
              <p className={styles.sectionDesc}>Intelligent scenarios curated dynamically for your position parameters.</p>
            </div>

            {/* Action Triggers */}
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <div className="w-full sm:w-[220px]">
                <Button
                  label={loading ? "Analyzing Matrix..." : questions.length ? "Regenerate Questions" : "Generate Questions"}
                  onClick={handleGenerateQuestions}
                  disabled={loading}
                />
              </div>

              {questions.length > 0 && (
                <button
                  onClick={() => navigate(`/interview/session/${id}`)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold transition-all duration-300 shadow-xl shadow-purple-500/20 active:scale-[0.98]"
                >
                  <span>Launch Live Session</span>
                  <LuArrowRight className="text-lg" />
                </button>
              )}
            </div>
          </div>

          {/* EMPTY ASSESSMENT PLACEHOLDER */}
          {!questions.length && (
            <div className="relative overflow-hidden rounded-3xl border border-dashed border-white/10 bg-white/[0.01] p-12 text-center max-w-4xl mx-auto mt-6">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-[200px] bg-purple-500/5 blur-3xl pointer-events-none" />
              <div className="relative z-10 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-violet-500/20 to-fuchsia-500/20 border border-violet-500/20 flex items-center justify-center text-3xl shadow-inner">
                  🤖
                </div>
                <h3 className="text-xl font-bold text-white">Console Engine Dormant</h3>
                <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
                  Trigger the generator matrix link above to pull customized real-time parameters directly into your active window workspace.
                </p>
              </div>
            </div>
          )}

          {/* GENERATED QUESTIONS COMPILER MATRIX */}
          <div className="grid grid-cols-1 gap-4">
            {questions.map((question, index) => (
              <div key={question._id} className={styles.questionCard}>
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-violet-500/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className={styles.questionIndexBox}>
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="flex-1 space-y-3.5 pt-1">
                  <p className="text-base sm:text-lg font-bold text-slate-200 leading-snug group-hover:text-white transition-colors">
                    {question.question}
                  </p>
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs font-semibold text-violet-400">
                      <LuSparkles className="text-xs" />
                      {question.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

// Sub-Component Mini Metrics Card Sheet
interface MiniCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
}

const MiniCard = ({ icon, title, value }: MiniCardProps) => {
  return (
    <div className="group relative overflow-hidden min-w-[200px] xl:min-w-full shrink-0 snap-center rounded-2xl sm:rounded-3xl border border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-md p-5 transition-all duration-300 border-b-2 hover:border-b-violet-500/50 hover:-translate-y-1">
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-violet-500/5 to-transparent pointer-events-none" />
      <div className="relative z-10 flex flex-row xl:flex-col items-center xl:items-start gap-4 xl:gap-0">
        <div className="w-10 h-10 shrink-0 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 text-lg xl:mb-4">
          {icon}
        </div>
        <div>
          <p className="text-slate-500 font-semibold tracking-wide text-xs uppercase">{title}</p>
          <h3 className="text-lg sm:text-xl font-black text-slate-200 mt-0.5 capitalize">{value}</h3>
        </div>
      </div>
    </div>
  );
};

export default InterviewDetails;