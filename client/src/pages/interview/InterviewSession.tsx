import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getInterviewQuestions } from "../../services/interviewService";
import { sumbitAnswers } from "../../services/answerService";

type Question = {
    _id: string;
    question: string;
};

const InterviewSession = () => {
    const navigate = useNavigate();

    // ---------------- ROUTE PARAMS ----------------

    const { id } = useParams();

    // ---------------- STATES ----------------

    const [questions, setQuestions] = useState<Question[]>([]);

    const [currentQuestionIndex, setCurrentQuestionIndex] =
        useState(0);

    const [answers, setAnswers] = useState<string[]>([]);

    const [loading, setLoading] = useState(true);

    const [submitting, setSubmitting] =
        useState(false);

    // ---------------- CURRENT ANSWER ----------------

    const currentAnswer =
        answers[currentQuestionIndex] || "";

    // ---------------- FETCH QUESTIONS ----------------

    const finishInterview = async (
        finalAnswers: string[]
    ) => {
        try {
            setSubmitting(true);

            if (!id) {
                return
            }

            // --------------  Format Answers  --------------
            const formattedAnswers = questions.map(
                (question, index) => ({
                    questionId: question._id,

                    answer: finalAnswers[index] || "",
                })
            )

            // ----------- Api Call ---------
            const data = await sumbitAnswers(
                id,
                formattedAnswers
            )

            console.log(data);

            navigate("/dashboard");

        } catch (error) {
            console.log(error);
        } finally {
            setSubmitting(false);
        }
    };

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                setLoading(true);

                if (!id) return;

                const data =
                    await getInterviewQuestions(id);

                setQuestions(data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchQuestions();
    }, [id]);

    // ---------------- CURRENT QUESTION ----------------

    const currentQuestion =
        questions[currentQuestionIndex];

    // ---------------- PROGRESS ----------------

    const progress =
        questions.length > 0
            ? ((currentQuestionIndex + 1) /
                questions.length) *
            100
            : 0;

    // ---------------- HANDLE ANSWER CHANGE ----------------

    const handleAnswerChange = (
        value: string
    ) => {
        const updatedAnswers = [...answers];

        updatedAnswers[currentQuestionIndex] =
            value;

        setAnswers(updatedAnswers);
    };

    // ---------------- NEXT QUESTION ----------------

    const handleNextQuestion = () => {
        if (!currentAnswer.trim()) return;

        if (
            currentQuestionIndex <
            questions.length - 1
        ) {
            setCurrentQuestionIndex(
                (prev) => prev + 1
            );
        } else {
            finishInterview(answers);
        }
    };

    // ---------------- PREVIOUS QUESTION ----------------

    const handlePreviousQuestion = () => {
        if (currentQuestionIndex === 0)
            return;

        setCurrentQuestionIndex(
            (prev) => prev - 1
        );
    };

    // ---------------- KEYBOARD SHORTCUT ----------------

    useEffect(() => {
        const handleKeyDown = (
            e: KeyboardEvent
        ) => {
            if (
                e.ctrlKey &&
                e.key === "Enter"
            ) {
                handleNextQuestion();
            }
        };

        window.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () => {
            window.removeEventListener(
                "keydown",
                handleKeyDown
            );
        };
    });


    // ---------------- LOADING ----------------

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
                Loading interview...
            </div>
        );
    }

    // ---------------- EMPTY STATE ----------------

    if (!questions.length) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
                No questions found.
            </div>
        );
    }

    if (!currentQuestion) {
        return (
            <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
                No interview questions found.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-white flex justify-center px-4 py-10">

            {/* MAIN CONTAINER */}
            <div className="w-full max-w-4xl">

                {/* HEADER */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold">
                        AI Interview Session
                    </h1>

                    <p className="text-slate-400 mt-2">
                        Answer carefully and clearly
                    </p>
                </div>

                {/* PROGRESS */}
                <div className="mb-8">

                    <div className="flex justify-between text-sm text-slate-400 mb-2">
                        <span>
                            Question{" "}
                            {currentQuestionIndex + 1}
                        </span>

                        <span>
                            {questions.length} Total
                        </span>
                    </div>

                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                            style={{
                                width: `${progress}%`,
                            }}
                            className="h-full bg-purple-500 transition-all duration-300"
                        />
                    </div>
                </div>

                {/* QUESTION CARD */}
                <div
                    className="
            bg-slate-900/70
            border border-slate-800
            rounded-3xl
            p-8
            shadow-2xl
            backdrop-blur-xl
          "
                >

                    {/* LABEL */}
                    <p className="text-sm text-purple-400 mb-4 font-medium">
                        Current Question
                    </p>

                    {/* QUESTION */}
                    <h2 className="text-2xl font-semibold leading-relaxed">
                        {currentQuestion?.question}
                    </h2>

                    {/* ANSWER BOX */}
                    <div className="mt-8">

                        <label className="block text-sm text-slate-400 mb-3">
                            Your Answer
                        </label>

                        <textarea
                            value={currentAnswer}
                            onChange={(e) =>
                                handleAnswerChange(
                                    e.target.value
                                )
                            }
                            placeholder="Type your answer here..."
                            rows={8}
                            className="
                w-full
                rounded-2xl
                bg-slate-800/70
                border border-slate-700
                p-4
                text-white
                placeholder-slate-500
                outline-none
                resize-none
                focus:ring-2
                focus:ring-purple-500
              "
                        />

                        <p className="text-xs text-slate-500 mt-2">
                            Press Ctrl + Enter to continue
                        </p>
                    </div>

                    {/* BUTTONS */}
                    <div className="flex items-center justify-between mt-8">

                        {/* PREVIOUS */}
                        <button
                            onClick={
                                handlePreviousQuestion
                            }
                            disabled={
                                currentQuestionIndex === 0
                            }
                            className="
                px-5 py-3
                rounded-xl
                bg-slate-800
                hover:bg-slate-700
                disabled:opacity-40
                disabled:cursor-not-allowed
                transition
              "
                        >
                            Previous
                        </button>

                        {/* NEXT */}
                        <button
                            onClick={
                                handleNextQuestion
                            }
                            disabled={
                                !currentAnswer.trim() ||
                                submitting
                            }
                            className="
                px-6 py-3
                rounded-xl
                bg-purple-600
                hover:bg-purple-700
                disabled:opacity-40
                disabled:cursor-not-allowed
                transition
                flex items-center gap-2
              "
                        >
                            {submitting ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />

                                    Submitting...
                                </>
                            ) : currentQuestionIndex ===
                                questions.length - 1 ? (
                                "Finish Interview"
                            ) : (
                                "Next Question"
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InterviewSession;