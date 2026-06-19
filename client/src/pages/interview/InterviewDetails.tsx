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
      <div className={DetailsStyles.loaderContainer}>
        <div className={DetailsStyles.loaderWrapper}>
          <div className={DetailsStyles.loaderSpinner}>
            <LuSparkles className={DetailsStyles.loaderIcon} />
          </div>
          <p className={DetailsStyles.loaderText}>Loading Simulation Environment...</p>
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

          <div className={DetailsStyles.heroLayoutGrid}>
            {/* Core Assessment Content */}
            <div className={DetailsStyles.heroMainContent}>
              <div>
                <div className={DetailsStyles.pillBadge}>
                  <LuSparkles />
                  <span>AI Interactive Assessment</span>
                </div>

                <h1 className={DetailsStyles.heroRoleTitle}>
                  {interview.role}
                </h1>

                <p className={DetailsStyles.heroDescription}>
                  Personalized AI interview preparation environment featuring production-grade core technical challenges, evaluation metrics, and comprehensive post-session telemetry.
                </p>
              </div>

              {/* Dynamic Technologies Segment */}
              <div className={DetailsStyles.techStackWrapper}>
                <p className={DetailsStyles.techStackLabel}>
                  Target Stack Focus
                </p>
                <div className={DetailsStyles.techStackGrid}>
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
            <div className={DetailsStyles.miniCardContainer}>
              <MiniCard icon={<LuBrain />} title="Difficulty Status" value={interview.difficulty} />
              <MiniCard icon={<LuClock3 />} title="Experience Tier" value={`${interview.experience} Years`} />
              <MiniCard icon={<LuCalendarDays />} title="Generated Timeline" value={new Date(interview.createdAt).toLocaleDateString()} />
            </div>
          </div>
        </div>

        {/* INTERVIEW TEST QUESTIONS CONSOLE */}
        <div className="space-y-6">
          <div className={DetailsStyles.consoleHeaderLayout}>
            <div>
              <h2 className={DetailsStyles.sectionTitle}>AI Evaluation Parameters</h2>
              <p className={DetailsStyles.sectionDesc}>Intelligent scenarios curated dynamically for your position parameters.</p>
            </div>

            {/* Action Triggers */}
            <div className={DetailsStyles.actionTriggerLayout}>
              <div className={DetailsStyles.generateBtnWrapper}>
                <Button
                  label={loading ? "Analyzing Matrix..." : questions.length ? "Regenerate Questions" : "Generate Questions"}
                  onClick={handleGenerateQuestions}
                  disabled={loading}
                />
              </div>

              {questions.length > 0 && (
                <button
                  onClick={() => navigate(`/interview/session/${id}`)}
                  className={DetailsStyles.launchSessionBtn}
                >
                  <span>Launch Live Session</span>
                  <LuArrowRight className="text-lg" />
                </button>
              )}
            </div>
          </div>

          {/* EMPTY ASSESSMENT PLACEHOLDER */}
          {!questions.length && (
            <div className={DetailsStyles.emptyPlaceholder}>
              <div className={DetailsStyles.emptyPlaceholderGlow} />
              <div className={DetailsStyles.emptyPlaceholderContent}>
                <div className={DetailsStyles.emptyPlaceholderIconWrapper}>
                  🤖
                </div>
                <h3 className={DetailsStyles.emptyPlaceholderTitle}>Console Engine Dormant</h3>
                <p className={DetailsStyles.emptyPlaceholderDesc}>
                  Trigger the generator matrix link above to pull customized real-time parameters directly into your active window workspace.
                </p>
              </div>
            </div>
          )}

          {/* GENERATED QUESTIONS COMPILER MATRIX */}
          <div className={DetailsStyles.questionsMatrixGrid}>
            {questions.map((question, index) => (
              <div key={question._id} className={DetailsStyles.questionCard}>
                <div className={DetailsStyles.questionCardHoverGlow} />
                
                <div className={DetailsStyles.questionIndexBox}>
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className={DetailsStyles.questionContentLayout}>
                  <p className={DetailsStyles.questionText}>
                    {question.question}
                  </p>
                  <div>
                    <span className={DetailsStyles.questionTypeBadge}>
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
    <div className={DetailsStyles.miniCardWrapper}>
      <div className={DetailsStyles.miniCardHoverGlow} />
      <div className={DetailsStyles.miniCardContentLayout}>
        <div className={DetailsStyles.miniCardIconWrapper}>
          {icon}
        </div>
        <div>
          <p className={DetailsStyles.miniCardTitle}>{title}</p>
          <h3 className={DetailsStyles.miniCardValue}>{value}</h3>
        </div>
      </div>
    </div>
  );
};

export default InterviewDetails;