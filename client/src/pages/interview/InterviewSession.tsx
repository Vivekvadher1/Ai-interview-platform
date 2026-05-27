import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getInterviewQuestions } from "../../services/interviewService";
import { submitAnswers } from "../../services/answerService";
import { showErrorToast, showSuccessToast } from "../../utils/toast";
import InterviewTimer from "./InterviewTimer";

type Question = {
  _id: string;
  question: string;
};

const styles = {
  layoutWrapper:
    "min-h-screen bg-[#040815] text-slate-100 flex flex-col justify-between items-center px-3 py-4 sm:px-4 sm:py-12 select-none relative overflow-x-hidden",
  glowLeft:
    "absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 w-[550px] h-[550px] rounded-full bg-violet-600/5 blur-[140px] pointer-events-none -z-10",
  glowRight:
    "absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[550px] h-[550px] rounded-full bg-fuchsia-600/5 blur-[140px] pointer-events-none -z-10",
  container:
    "w-full max-w-4xl relative z-10 flex-1 flex flex-col justify-center",
  workspaceCard:
    "bg-gradient-to-br from-[#090f24]/90 via-[#060b1a]/95 to-[#030611] border border-white/[0.06] rounded-[24px] p-4 sm:p-10 shadow-[0_30px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl relative overflow-hidden mt-3 sm:mt-6",
  textarea:
    "w-full rounded-2xl bg-slate-950/60 border border-white/[0.08] p-4 sm:p-5 text-slate-100 placeholder-slate-600 outline-none resize-none transition-all duration-300 font-medium leading-relaxed focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 min-h-[160px] sm:min-h-[220px]",
  btnSecondary:
    "flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3.5 rounded-xl font-bold bg-white/[0.02] border border-white/10 text-slate-300 hover:text-white hover:bg-white/[0.05] disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-200 active:scale-[0.98] text-xs sm:text-sm",
  btnPrimary:
    "flex items-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 shadow-xl shadow-purple-500/10 active:scale-[0.98] text-xs sm:text-sm",
};

const InterviewSession = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showQuitModal, setShowQuitModal] = useState(false);

  const hasSubmittedRef = useRef(false);
  const currentAnswer = answers[currentQuestionIndex] || "";

  const finishInterview = async (finalAnswers: string[]) => {
    if (hasSubmittedRef.current) return;
    hasSubmittedRef.current = true;

    try {
      setSubmitting(true);
      if (!id) return;

      const formattedAnswers = questions.map((question, index) => ({
        questionId: question._id,
        answer: finalAnswers[index] || "",
      }));

      await submitAnswers(id, formattedAnswers);
      showSuccessToast("Interview submitted successfully 🎉");
      navigate(`/interview/result/${id}`, { replace: true });
    } catch (error) {
      console.error(error);
      hasSubmittedRef.current = false;
      showErrorToast("Failed to submit interview");
    } finally {
      setSubmitting(false);
    }
  };  

  const handleTimeUp = () => {
    if (hasSubmittedRef.current) return;
    showErrorToast("Time is up. Interview submitted automatically.");
    finishInterview(answers);
  };

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        if (!id) return;
        const data = await getInterviewQuestions(id);
        setQuestions(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [id]);

  const currentQuestion = questions[currentQuestionIndex];
  const progress =
    questions.length > 0
      ? ((currentQuestionIndex + 1) / questions.length) * 100
      : 0;

  const handleAnswerChange = (value: string) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestionIndex] = value;
    setAnswers(updatedAnswers);
  };

  const handleNextQuestion = () => {
    // Read directly from the updated component states instead of standardizing references
    const activeAnswer = answers[currentQuestionIndex] || "";

    if (!activeAnswer.trim()) {
      showErrorToast("Please provide an answer before moving forward.");
      return;
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      finishInterview(answers);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex === 0) {
      navigate(-1);
      return;
    }
    setCurrentQuestionIndex((prev) => prev - 1);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "Enter") {
        e.preventDefault();
        handleNextQuestion();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }); // Keep dependency dynamic so it evaluates current state context on click bindings

  if (loading) {
    return (
      <div className="min-h-screen bg-[#040815] flex flex-col items-center justify-center text-slate-400 gap-3">
        <div className="w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-sm font-medium tracking-wide animate-pulse">
          Setting up secure assessment link...
        </span>
      </div>
    );
  }

  if (!questions.length || !currentQuestion) {
    return (
      <div className="min-h-screen bg-[#040815] text-slate-400 flex items-center justify-center font-medium">
        No active evaluation sequences detected.
      </div>
    );
  }

  return (
    <div className={styles.layoutWrapper}>
      <div className={styles.glowLeft} />
      <div className={styles.glowRight} />

      <div className={styles.container}>
        <div className="flex items-center justify-between gap-4 mb-3 sm:mb-6">
          <div>
            <h1 className="text-lg sm:text-2xl font-black text-white tracking-tight">
              Active Evaluation Matrix
            </h1>
            <p className="text-[11px] sm:text-sm text-slate-500 mt-0.5">
              Maintain system visibility. Do not refresh window.
            </p>
          </div>

          <button
            disabled={submitting}
            onClick={() => setShowQuitModal(true)}
            className="
            flex items-center
             gap-1.5 px-3 py-1.5 
             sm:px-3.5 sm:py-2 text-[11px] 
             sm:text-xs font-bold text-rose-400 
             hover:text-rose-300 bg-rose-500/5 
             hover:bg-rose-500/10 border border-rose-500/10 
             hover:border-rose-500/20 rounded-xl 
             transition-all duration-200 disabled:opacity-30
             "
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>Quit</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4 items-stretch">
          <div className="md:col-span-1 bg-white/[0.01] border border-white/[0.04] backdrop-blur-md rounded-2xl p-3 sm:p-4 flex flex-col justify-center">
            <div className="flex justify-between items-end text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 sm:mb-2.5">
              <span>Progress Index</span>
              <span className="text-slate-300 font-mono text-xs sm:text-sm">
                {currentQuestionIndex + 1}/{questions.length}
              </span>
            </div>
            <div className="w-full h-1.5 sm:h-2 bg-slate-900 rounded-full overflow-hidden border border-white/[0.02]">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-500"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <InterviewTimer durationInMinutes={15} onTimeUp={handleTimeUp} />
          </div>
        </div>

        <div className={styles.workspaceCard}>
          <div className="absolute top-0 left-0 w-32 h-32 bg-purple-500/5 blur-2xl pointer-events-none" />

          <span className="inline-flex items-center text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] text-violet-400 mb-1.5 sm:mb-3">
            Prompt Objective
          </span>
          <h2 className="text-base sm:text-xl md:text-2xl font-bold leading-relaxed text-slate-100 line-clamp-4 sm:line-clamp-none">
            {currentQuestion.question}
          </h2>

          <div className="mt-4 sm:mt-8 border-t border-white/[0.04] pt-4 sm:pt-6">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500">
                Your Response Terminal
              </label>
              <span className="text-[11px] text-slate-600 font-mono hidden sm:inline">
                UTF-8 Compiler Active
              </span>
            </div>

            <textarea
              disabled={submitting}
              value={currentAnswer}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder="Structure your solution clearly, providing real-world paradigms where applicable..."
              className={`${styles.textarea} disabled:opacity-40 disabled:cursor-not-allowed`}
            />

            <div className="flex justify-between items-center mt-2 sm:mt-3">
              <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
                Shortcuts:{" "}
                <kbd className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded font-mono text-slate-400">
                  Ctrl
                </kbd>{" "}
                +{" "}
                <kbd className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded font-mono text-slate-400">
                  Enter
                </kbd>{" "}
                to proceed
              </p>
              <span className="text-[11px] sm:text-xs font-mono text-slate-500">
                {currentAnswer.length} chars
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-5 sm:mt-8 border-t border-white/[0.04] pt-4 sm:pt-6">
            <button
              onClick={handlePreviousQuestion}
              disabled={submitting}
              className={styles.btnSecondary}
            >
              <svg
                className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              <span>Backtrack</span>
            </button>

            <button
              onClick={handleNextQuestion}
              disabled={!currentAnswer.trim() || submitting}
              className={styles.btnPrimary}
            >
              {submitting ? (
                <>
                  <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Transmitting...</span>
                </>
              ) : currentQuestionIndex === questions.length - 1 ? (
                <>
                  <span>Commit Assignment</span>
                  <svg
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 002-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    />
                  </svg>
                </>
              ) : (
                <>
                  <span>Advance Stream</span>
                  <svg
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {showQuitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
          <div className="bg-[#090f24] border border-white/[0.08] rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative overflow-hidden">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 text-xl mb-4 sm:mb-5">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Abort Active Session?
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
              Quitting will immediately terminate the testing runtime
              environment. Any answers typed during this continuous window will
              be permanently discarded.
            </p>
            <div className="flex gap-3 mt-5 sm:mt-6">
              <button
                onClick={() => setShowQuitModal(false)}
                className="flex-1 py-2.5 sm:py-3 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 rounded-xl font-bold text-slate-300 text-xs sm:text-sm transition"
              >
                Resume
              </button>
              <button
                onClick={() => navigate(-1)}
                className="flex-1 py-2.5 sm:py-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold text-xs sm:text-sm transition shadow-lg shadow-rose-600/10"
              >
                Discard & Exit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewSession;
