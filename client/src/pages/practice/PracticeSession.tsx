import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { evaluatePracticeAnswer, generatePracticeQuestion } from "../../services/practiceService";
import { showErrorToast } from "../../utils/toast";
import type { PracticeEvaluation } from "../../types/practice";
import { PracticeSessionStyles as styles } from "../../styles/PracticeSessionStyles";

const PracticeSession = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const { question, skill, difficulty } = location.state || {};

    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);
    const [evaluation, setEvaluation] = useState<PracticeEvaluation | null>(null);
    const [currentQuestion, setCurrentQuestion] = useState(question || "");
    const [loadingNext, setLoadingNext] = useState(false);
    const [questionsCompleted, setQuestionsCompleted] = useState(0);
    const [scores, setScores] = useState<number[]>([]);

    // Fallback View if question state missing
    if (!currentQuestion) {
        return (
            <div className={styles.fallbackContainer}>
                <div className="text-center max-w-sm px-4">
                    <div className="text-4xl mb-4">🧩</div>
                    <p className="text-slate-400 mb-6 font-medium">
                        No active practice session found. Let's get you back on track.
                    </p>
                    <button
                        onClick={() => navigate("/practice")}
                        className={styles.fallbackButton}
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    const handleSubmit = async () => {
        if (!answer.trim()) {
            showErrorToast("Please write an answer first");
            return;
        }

        try {
            setLoading(true);
            const result = await evaluatePracticeAnswer({
                question: currentQuestion,
                answer,
            });

            setEvaluation(result.evaluation);
            setScores((prev) => [...prev, result.evaluation.score]);
            setQuestionsCompleted((prev) => prev + 1);
        } catch (error) {
            console.error(error);
            showErrorToast("Failed to evaluate answer");
        } finally {
            setLoading(false);
        }
    };

    const handleNextQuestion = async () => {
        try {
            setLoadingNext(true);
            const result = await generatePracticeQuestion({ skill, difficulty });

            setCurrentQuestion(result.question);
            setAnswer("");
            setEvaluation(null);

            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        } catch (error) {
            console.error(error);
            showErrorToast("Failed to generate question");
        } finally {
            setLoadingNext(false);
        }
    };

    const averageScore =
        scores.length > 0
            ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1)
            : "0";

    return (
        <div className={styles.pageBg}>
            <div className={styles.pageWrapper}>

                {/* Dynamic Context Header */}
                <div className={styles.headerMetadataRow}>
                    <div className="flex flex-col gap-1 text-left">
                        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                            AI Interview Sandbox
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-400 font-medium">
                            Formulate clear architectural solutions to train your core system intuition.
                        </p>
                    </div>
                    <div className={styles.badgeGroup}>
                        <span className={styles.badgeSkill}>{skill || "General Stack"}</span>
                        <span className={`
              ${styles.badgeDifficultyBase}
              ${difficulty?.toLowerCase() === "easy" && styles.badgeEasy}
              ${difficulty?.toLowerCase() === "medium" && styles.badgeMedium}
              ${difficulty?.toLowerCase() === "hard" && styles.badgeHard}
            `}>
                            {difficulty || "Adaptive"}
                        </span>
                    </div>
                </div>

                {/* Analytical Progress Metrics Panel */}
                <div className={styles.metricsGrid}>
                    <div className={styles.metricsCard}>
                        <div className={styles.metricsHeaderRow}>
                            <p className={styles.metricsLabel}>Questions Completed</p>
                            <span className="text-lg">🎯</span>
                        </div>
                        <h3 className={styles.metricsCountViolet}>{questionsCompleted}</h3>
                    </div>

                    <div className={styles.metricsCard}>
                        <div className={styles.metricsHeaderRow}>
                            <p className={styles.metricsLabel}>Session Average</p>
                            <span className="text-lg">📈</span>
                        </div>
                        <h3 className={styles.metricsCountCyan}>{averageScore}<span className="text-base text-slate-500 font-medium">/10</span></h3>
                    </div>
                </div>

                {/* Content Panel Split */}
                <div className="flex flex-col gap-6 w-full">

                    {/* Challenge Prompt Node */}
                    <div className={styles.contentCard}>
                        <div className="flex items-center gap-2 mb-3.5">
                            <span className="w-2 h-2 rounded-full bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                            <h2 className={styles.cardHeading}>Interview Question</h2>
                        </div>
                        <div className={styles.questionInnerContainer}>
                            <p className={styles.questionBodyText}>{currentQuestion}</p>
                        </div>
                    </div>

                    {/* Interactive Response Terminal */}
                    <div className={styles.contentCard}>
                        <div className="flex items-center gap-2 mb-3.5">
                            <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                            <h2 className={styles.cardHeading}>Your Response</h2>
                        </div>
                        <textarea
                            value={answer}
                            onChange={(e) => setAnswer(e.target.value)}
                            placeholder="Formulate your structured architectural or algorithmic approach here..."
                            className={styles.responseTextArea}
                            disabled={loading}
                        />

                        <div className="relative mt-5 w-full">
                            {loading && <div className={styles.submitButtonPulseGlow} />}
                            <button
                                onClick={handleSubmit}
                                disabled={loading || loadingNext}
                                className={styles.submitButton}
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2.5">
                                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Synthesizing System Response...
                                    </span>
                                ) : (
                                    "Submit Response for Evaluation"
                                )}
                            </button>
                        </div>
                    </div>

                    {/* AI Comprehensive Evaluation Matrix Output */}
                    {evaluation && (
                        <div className={`${styles.contentCard} border-violet-500/20 shadow-violet-950/20`}>
                            <h2 className={`${styles.cardHeading} border-b border-white/[0.04] pb-4 mb-6`}>
                                AI Evaluation Analysis Matrix
                            </h2>

                            {/* Central Dynamic Score Display Block */}
                            <div className={styles.scoreMetricBlock}>
                                <div className={styles.scoreValue}>
                                    {evaluation.score}
                                    <span className="text-xl sm:text-2xl text-slate-500 font-bold ml-1">/10</span>
                                </div>
                                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1.5">
                                    Performance Score Index
                                </div>
                            </div>

                            {/* Component Specific Matrix Metrics Row Split */}
                            <div className={styles.subMetricsGrid}>
                                <div className={styles.metricPill}>
                                    <span className="text-slate-400">Communication</span>
                                    <span className="text-violet-400 font-extrabold">{evaluation.communication}</span>
                                </div>
                                <div className={styles.metricPill}>
                                    <span className="text-slate-400">Technical Depth</span>
                                    <span className="text-violet-400 font-extrabold">{evaluation.technicalKnowledge}</span>
                                </div>
                                <div className={styles.metricPill}>
                                    <span className="text-slate-400">Problem Solving</span>
                                    <span className="text-violet-400 font-extrabold">{evaluation.problemSolving}</span>
                                </div>
                                <div className={styles.metricPill}>
                                    <span className="text-slate-400">Confidence Metric</span>
                                    <span className="text-violet-400 font-extrabold">{evaluation.confidence}</span>
                                </div>
                            </div>

                            {/* Vector Diagnostic Arrays Stack */}
                            <div className="w-full space-y-6 text-left">
                                <div>
                                    <h3 className={styles.feedbackVectorHeadingGreen}>Identified Strengths</h3>
                                    <ul className={styles.vectorListStyle}>
                                        {evaluation.strengths?.map((item: string, index: number) => (
                                            <li key={index} className="flex items-start gap-3">
                                                <span className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
                                                <span className="text-slate-300 font-medium">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h3 className={styles.feedbackVectorHeadingRed}>Growth Vectors</h3>
                                    <ul className={styles.vectorListStyle}>
                                        {evaluation.weaknesses?.map((item: string, index: number) => (
                                            <li key={index} className="flex items-start gap-3">
                                                <span className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full bg-rose-400 shadow-[0_0_6px_rgba(251,113,133,0.6)]" />
                                                <span className="text-slate-300 font-medium">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className={styles.narrativeTextBlock}>
                                    <h3 className={styles.feedbackVectorHeadingPlain}>Comprehensive Breakdown</h3>
                                    <p className={styles.narrativeParagraph}>{evaluation.feedback}</p>
                                </div>

                                <div className={styles.narrativeTextBlock}>
                                    <h3 className={styles.feedbackVectorHeadingPlain}>Strategic Recommendations</h3>
                                    <p className={styles.narrativeParagraph}>{evaluation.recommendation}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Action Trigger Buttons Footer */}
                    <div className={styles.actionsFooterRow}>
                        <button
                            onClick={handleNextQuestion}
                            disabled={loading || loadingNext}
                            className={styles.ctaPrimaryButton}
                        >
                            {loadingNext ? "Synthesizing Next Prompt..." : "Try Another Question"}
                        </button>

                        <button
                            onClick={() => navigate("/practice")}
                            disabled={loading || loadingNext}
                            className={styles.ctaSecondaryButton}
                        >
                            Exit Practice Session
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default PracticeSession;