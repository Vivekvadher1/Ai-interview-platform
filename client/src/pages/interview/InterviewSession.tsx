import { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getInterviewQuestions } from "../../services/interviewService";
import { submitAnswers } from "../../services/answerService";
import { showErrorToast, showSuccessToast } from "../../utils/toast";
import InterviewTimer from "./InterviewTimer";
import type { Question } from "../../types/question";
import { SessionStyles } from "../../styles/InterviewStyles";

const InterviewSession = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showQuitModal, setShowQuitModal] = useState(false);

  const hasSubmittedRef = useRef(false);
  const isFetchingRef = useRef(false);

  const indexKey = `currentQuestionIndex_${id}`;
  const answerKey = `interviewAnswers_${id}`;

  // Persistence Hydration Layers
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(() => {
    if (!id) return 0;

    const savedIndex = sessionStorage.getItem(`currentQuestionIndex_${id}`);
    return savedIndex ? parseInt(savedIndex, 10) : 0;
  });

  const [answers, setAnswers] = useState<string[]>(() => {
    if (!id) return [];

    const savedAnswers = sessionStorage.getItem(`interviewAnswers_${id}`);
    return savedAnswers ? JSON.parse(savedAnswers) : [];
  });

  const currentAnswer = answers[currentQuestionIndex] || "";

  const getInterviewDuration = (questionCount: number) => {
    switch (questionCount) {
      case 5:
        return 10;
      case 10:
        return 20;
      case 15:
        return 30;
      default:
        return 20;
    }
  };

  const durationMinutes = getInterviewDuration(questions.length);

  // Keep state collections completely synced with sessionStorage
  useEffect(() => {
    sessionStorage.setItem(indexKey, currentQuestionIndex.toString());
  }, [currentQuestionIndex, indexKey]);

  useEffect(() => {
    sessionStorage.setItem(answerKey, JSON.stringify(answers));
  }, [answers, answerKey]);

  // Handle baseline duration assessment setup
  useEffect(() => {
    if (loading || questions.length === 0 || !id) return;

    const timerKey = `interviewEndTime_${id}`;
    const existingEndTime = localStorage.getItem(timerKey);

    if (!existingEndTime) {
      const endTime = Date.now() + durationMinutes * 60 * 1000;
      localStorage.setItem(timerKey, endTime.toString());
    }
  }, [durationMinutes, id, loading, questions.length]);

  // Central submission handler block
  const executeSubmission = useCallback(
    async (finalAnswers: string[], targetQuestions: Question[]) => {
      if (hasSubmittedRef.current) return;
      hasSubmittedRef.current = true;

      try {
        setSubmitting(true);
        if (!id) return;

        const formattedAnswers = targetQuestions.map((question, index) => ({
          questionId: question._id,
          answer: finalAnswers[index] || "",
        }));

        await submitAnswers(id, formattedAnswers);

        localStorage.removeItem(`interviewEndTime_${id}`);
        sessionStorage.removeItem(indexKey);
        sessionStorage.removeItem(answerKey);
        sessionStorage.removeItem(`${indexKey}_completed`);

        showSuccessToast("Interview submitted successfully 🎉");
        navigate(`/interview/result/${id}`, { replace: true });
      } catch (error) {
        console.error("Submission operational crash:", error);
        hasSubmittedRef.current = false;
        showErrorToast("Failed to submit interview");
      } finally {
        setSubmitting(false);
      }
    },
    [id, navigate, answerKey, indexKey]
  );

  // Primary API Data pipeline fetch loop
  useEffect(() => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;

    const fetchQuestions = async () => {
      try {
        setLoading(true);
        if (!id) {
          setLoading(false);
          return;
        }

        const data = await getInterviewQuestions(id);
        if (!data || data.length === 0) {
          setQuestions([]);
          return;
        }

        setQuestions(data);

        // Extract fresh reference sets from session configurations
        const savedIndex = sessionStorage.getItem(indexKey);
        const currentIndex = savedIndex ? parseInt(savedIndex, 10) : 0;
        const codingCompleted = sessionStorage.getItem(`${indexKey}_completed`) === "true";

        if (codingCompleted && currentIndex >= data.length) {
          executeSubmission(answers, data);
          return;
        }

        setCurrentQuestionIndex(Math.max(0, Math.min(currentIndex, data.length - 1)));
      } catch (error) {
        console.error("Data pipeline load exception:", error);
        showErrorToast("Failed to fetch evaluation layout");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [id, indexKey, answers, executeSubmission]);

  const handleTimeUp = () => {
    if (hasSubmittedRef.current) return;
    showErrorToast("Time is up. Interview submitted automatically.");
    executeSubmission(answers, questions);
  };

  const handleAnswerChange = (value: string) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestionIndex] = value;
    setAnswers(updatedAnswers);
  };

  const currentQuestion = questions[currentQuestionIndex];

  const handleNextQuestion = useCallback(() => {
    if (!currentQuestion) return;
    const activeAnswer = answers[currentQuestionIndex] || "";

    if (currentQuestion.type !== "Coding" && !activeAnswer.trim()) {
      showErrorToast("Please provide an answer before moving forward");
      return;
    }

    if (currentQuestion.type === "Coding") {
      navigate(`/coding/${currentQuestion._id}?interviewId=${id}&index=${currentQuestionIndex}`);
      return;
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      executeSubmission(answers, questions);
    }
  }, [currentQuestion, currentQuestionIndex, questions, answers, id, navigate, executeSubmission]);

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex === 0) {
      navigate(-1);
      return;
    }
    setCurrentQuestionIndex((prev) => prev - 1);
  };

  // Keyboard shortcut tracking loop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "Enter") {
        e.preventDefault();
        handleNextQuestion();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNextQuestion]);

  if (loading) {
    return (
      <div className={SessionStyles.loaderContainer}>
        <div className={SessionStyles.loaderSpinner} />
        <span className={SessionStyles.loaderText}>Setting up secure assessment link...</span>
      </div>
    );
  }

  if (!questions.length || !currentQuestion) {
    return <div className={SessionStyles.emptyContainer}>No active evaluation sequences detected.</div>;
  }

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className={SessionStyles.layoutWrapper}>
      <div className={SessionStyles.glowLeft} />
      <div className={SessionStyles.glowRight} />

      <div className={SessionStyles.container}>
        <div className={SessionStyles.headerActionRow}>
          <div>
            <h1 className={SessionStyles.headerTitle}>Active Evaluation Matrix</h1>
            <p className={SessionStyles.headerDesc}>Maintain system visibility. Do not refresh window.</p>
          </div>

          <button disabled={submitting} onClick={() => setShowQuitModal(true)} className={SessionStyles.quitBtn}>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Quit</span>
          </button>
        </div>

        <div className={SessionStyles.metaDiagnosticsGrid}>
          <div className={SessionStyles.progressPanelCard}>
            <div className={SessionStyles.progressMetaLabels}>
              <span>Progress Index</span>
              <span className={SessionStyles.progressValueText}>
                {currentQuestionIndex + 1}/{questions.length}
              </span>
            </div>
            <div className={SessionStyles.progressBarTrack}>
              <div style={{ width: `${progress}%` }} className={SessionStyles.progressBarFill} />
            </div>
          </div>

          <div className={SessionStyles.timerColumnWrapper}>
            <InterviewTimer onTimeUp={handleTimeUp} interviewId={id!} variant="standard" />
          </div>
        </div>

        <div className={SessionStyles.workspaceCard}>
          <div className={SessionStyles.workspaceMeshGlow} />

          <span className={SessionStyles.promptSubLabel}>Prompt Objective</span>
          <h2 className={SessionStyles.promptQuestionHeading}>{currentQuestion.question}</h2>

          <div className={SessionStyles.terminalSectionWrapper}>
            <div className={SessionStyles.terminalHeaderLayout}>
              <label className={SessionStyles.terminalTextareaLabel}>Your Recorded Submission</label>
              <span className={SessionStyles.terminalCompilerStatus}>UTF-8 Compiler Active</span>
            </div>

            <textarea
              disabled={submitting || currentQuestion.type === "Coding"}
              value={currentQuestion.type === "Coding" ? "Coding Solution under development on Workspace..." : currentAnswer}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder={currentQuestion.type === "Coding" ? "Click 'Open Coding Workspace' below to write code..." : "Structure your solution clearly..."}
              className={`${SessionStyles.textarea} disabled:opacity-40 disabled:cursor-not-allowed`}
            />

            <div className={SessionStyles.terminalFooterMetaRow}>
              <p className={SessionStyles.terminalShortcutsTip}>
                Shortcuts: <kbd className={SessionStyles.kbdLabel}>Ctrl</kbd> + <kbd className={SessionStyles.kbdLabel}>Enter</kbd> to proceed
              </p>
              <span className={SessionStyles.terminalCharCounter}>{currentAnswer.length} chars</span>
            </div>
          </div>

          <div className={SessionStyles.workspaceActionToolbar}>
            <button onClick={handlePreviousQuestion} disabled={submitting} className={SessionStyles.btnSecondary}>
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Backtrack</span>
            </button>

            <button
              onClick={handleNextQuestion}
              disabled={submitting || (currentQuestion.type !== "Coding" && !currentAnswer.trim())}
              className={SessionStyles.btnPrimary}
            >
              {submitting ? (
                <>
                  <div className={SessionStyles.submittingBtnSpinner} />
                  <span>Transmitting...</span>
                </>
              ) : currentQuestion.type === "Coding" ? (
                <>
                  <span>Open Coding Workspace</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              ) : currentQuestionIndex === questions.length - 1 ? (
                <>
                  <span>Commit Assignment</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 002-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </>
              ) : (
                <>
                  <span>Advance Stream</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {showQuitModal && (
        <div className={SessionStyles.modalDimmerOverlay}>
          <div className={SessionStyles.modalContentBox}>
            <h3 className={SessionStyles.modalTitleText}>Abort Active Session?</h3>
            <p className={SessionStyles.modalDescriptionText}>
              Quitting terminates processing sequences. Progress variables cache drops permanently.
            </p>
            <div className={SessionStyles.modalButtonFlexGroup}>
              <button onClick={() => setShowQuitModal(false)} className={SessionStyles.modalResumeBtn}>
                Resume
              </button>
              <button
                onClick={() => {
                  localStorage.removeItem(`interviewEndTime_${id}`);
                  sessionStorage.removeItem(indexKey);
                  sessionStorage.removeItem(answerKey);
                  setShowQuitModal(false);
                  navigate("/dashboard", { replace: true });
                }}
                className={SessionStyles.modalDiscardBtn}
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