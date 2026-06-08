import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { LuBrain, LuClock3, LuSparkles, LuCalendarDays, LuArrowRight } from "react-icons/lu";
import { getInterviewById, getInterviewQuestions } from "../../services/interviewService";
import type { Question } from "../../types/question";
import Button from "../../components/ui/Button";
import { showErrorToast, showSuccessToast } from "../../utils/toast";
import { generateQuestions } from "../../services/aiService";
import { DetailsStyles } from "../../styles/InterviewStyles";

interface Interview {
  _id: string;
  role: string;
  difficulty: string;
  experience: number;
  technologies: string[];
  createdAt: string;
}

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
    <div className={DetailsStyles.container}>
      <div className={DetailsStyles.globalGlowLeft} />
      <div className={DetailsStyles.globalGlowRight} />

      <div className={DetailsStyles.contentBounds}>
        
        {/* HERO HEADER REGION */}
        <div className={DetailsStyles.heroCard}>
          <div className={DetailsStyles.heroMeshGlow} />

          <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-8 xl:gap-12 relative z-10">
            {/* Core Assessment Content */}
            <div className="flex flex-col justify-between">
              <div>
                <div className={DetailsStyles.pillBadge}>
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
                    <div key={tech} className={DetailsStyles.techTag}>
                      <div className={DetailsStyles.techTagGlow} />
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
              <h2 className={DetailsStyles.sectionTitle}>AI Evaluation Parameters</h2>
              <p className={DetailsStyles.sectionDesc}>Intelligent scenarios curated dynamically for your position parameters.</p>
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
              <div key={question._id} className={DetailsStyles.questionCard}>
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-violet-500/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className={DetailsStyles.questionIndexBox}>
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