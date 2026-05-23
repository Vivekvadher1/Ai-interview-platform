import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
    useParams,
} from "react-router-dom";

import {
    LuBrain,
    LuBadgeCheck,
    LuSparkles,
} from "react-icons/lu";

import {
    getInterviewResults,
} from "../../services/resultService";

interface ResultAnswer {
    _id: string;

    answer: string;

    score: number;

    feedback: string;

    question: {
        question: string;

        type: string;
    };
}

interface ResultData {
    totalQuestions: number;

    totalScore: number;

    averageScore: number;

    answers: ResultAnswer[];
}

const InterviewResult = () => {
    const { id } = useParams();

    const navigate = useNavigate();

    const [results, setResults] =
        useState<ResultData | null>(
            null
        );

    const [loading, setLoading] =
        useState(true);

    // ---------------- FETCH RESULTS ----------------

    useEffect(() => {
        const fetchResults =
            async () => {
                try {
                    if (!id) return;

                    const data =
                        await getInterviewResults(
                            id
                        );

                    setResults(data);
                } catch (error) {
                    console.log(error);
                } finally {
                    setLoading(false);
                }
            };

        fetchResults();
    }, [id]);

    // ---------------- LOADING ----------------

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
                Loading Results...
            </div>
        );
    }

    // ---------------- EMPTY ----------------

    if (!results) {
        return (
            <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
                No results found.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-white px-4 py-10">

            <div className="max-w-6xl mx-auto">

                {/* HEADER */}
                <div
                    className="
            rounded-3xl
            border border-slate-800
            bg-slate-900/70
            backdrop-blur-xl
            p-8
            mb-10
          "
                >
                    <div className="flex items-center gap-4">
                        <div
                            className="
                w-16 h-16
                rounded-2xl
                bg-purple-500/20
                flex items-center justify-center
              "
                        >
                            <LuBadgeCheck className="text-3xl text-purple-400" />
                        </div>

                        <div>
                            <h1 className="text-4xl font-black">
                                Interview Results
                            </h1>

                            <p className="text-slate-400 mt-2">
                                AI evaluated your answers
                            </p>
                        </div>
                    </div>

                    {/* STATS */}
                    <div className="grid md:grid-cols-3 gap-5 mt-10">

                        <StatCard
                            title="Questions"
                            value={
                                results.totalQuestions
                            }
                        />

                        <StatCard
                            title="Total Score"
                            value={
                                results.totalScore
                            }
                        />

                        <StatCard
                            title="Average"
                            value={`${results.averageScore}/10`}
                        />
                    </div>
                </div>

                {/* ANSWERS */}
                <div className="space-y-6">

                    {results.answers.map(
                        (item, index) => (
                            <div
                                key={item._id}
                                className="
                  rounded-3xl
                  border border-slate-800
                  bg-slate-900/70
                  backdrop-blur-xl
                  p-7
                "
                            >
                                {/* QUESTION */}
                                <div className="flex items-start gap-4">

                                    <div
                                        className="
                      w-12 h-12
                      rounded-2xl
                      bg-purple-500/20
                      flex items-center justify-center
                      shrink-0
                    "
                                    >
                                        <LuBrain className="text-purple-400 text-xl" />
                                    </div>

                                    <div>
                                        <p className="text-sm text-purple-400 mb-2">
                                            Question {index + 1}
                                        </p>

                                        <h2 className="text-xl font-semibold leading-relaxed">
                                            {
                                                item.question
                                                    .question
                                            }
                                        </h2>
                                    </div>
                                </div>

                                {/* ANSWER */}
                                <div className="mt-8">
                                    <p className="text-sm text-slate-400 mb-2">
                                        Your Answer
                                    </p>

                                    <div
                                        className="
                      rounded-2xl
                      bg-slate-800/60
                      border border-slate-700
                      p-5
                      leading-relaxed
                    "
                                    >
                                        {item.answer}
                                    </div>
                                </div>

                                {/* FEEDBACK */}
                                <div className="mt-6 grid md:grid-cols-2 gap-5">

                                    <div
                                        className="
                      rounded-2xl
                      border border-emerald-500/20
                      bg-emerald-500/10
                      p-5
                    "
                                    >
                                        <div className="flex items-center gap-2 mb-3">
                                            <LuSparkles className="text-emerald-400" />

                                            <p className="font-semibold">
                                                AI Feedback
                                            </p>
                                        </div>

                                        <p className="text-slate-300 leading-relaxed">
                                            {item.feedback}
                                        </p>
                                    </div>

                                    {/* SCORE */}
                                    <div
                                        className="
                      rounded-2xl
                      border border-purple-500/20
                      bg-purple-500/10
                      p-5
                      flex flex-col items-center justify-center
                    "
                                    >
                                        <p className="text-slate-400">
                                            Score
                                        </p>

                                        <h2 className="text-5xl font-black mt-3">
                                            {item.score}
                                            <span className="text-2xl text-slate-400">
                                                /10
                                            </span>
                                        </h2>
                                    </div>
                                </div>
                            </div>
                        )
                    )}
                </div>

                {/* FOOTER ACTION */}
                <div className="mt-10 flex justify-center">
                    <button
                        onClick={() =>
                            navigate("/dashboard")
                        }
                        className="
              px-8 py-4
              rounded-2xl
              bg-purple-600
              hover:bg-purple-700
              transition
              font-semibold
            "
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
};

interface StatCardProps {
    title: string;

    value: string | number;
}

const StatCard = ({
    title,
    value,
}: StatCardProps) => {
    return (
        <div
            className="
        rounded-2xl
        border border-slate-800
        bg-slate-800/50
        p-6
      "
        >
            <p className="text-slate-400">
                {title}
            </p>

            <h2 className="text-4xl font-black mt-3">
                {value}
            </h2>
        </div>
    );
};

export default InterviewResult;