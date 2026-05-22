import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import {
    LuBrain,
    LuClock3,
    LuSparkles,
} from "react-icons/lu";

import { getInterviewById } from "../../services/interviewService";

import { generateQuestions } from "../../services/aiService";

import Button from "../../components/ui/Button";

interface Interview {
    _id: string;

    role: string;

    difficulty: string;

    experience: number;

    technologies: string[];

    createdAt: string;
}

interface Question {
    _id: string;

    question: string;

    type: string;

    createdAt: string;
}

const InterviewDetails = () => {
    const { id } = useParams();

    const [interview, setInterview] =
        useState<Interview | null>(null);

    const [questions, setQuestions] =
        useState<Question[]>([]);

    const [loading, setLoading] =
        useState(false);

    useEffect(() => {
        const fetchInterview = async () => {
            try {
                if (!id) return;

                const data =
                    await getInterviewById(id);

                setInterview(data);
            } catch (error) {
                console.log(error);
            }
        };

        fetchInterview();
    }, [id]);

    const handleGenerateQuestions =
        async () => {
            try {
                if (!id) return;

                setLoading(true);

                const data =
                    await generateQuestions(id);

                setQuestions(data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

    if (!interview) {
        return (
            <div className="text-white p-10">
                Loading...
            </div>
        );
    }

    return (
        <div className="relative overflow-hidden">

            {/* GLOW */}

            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-violet-500/10 blur-[120px] rounded-full" />

            <div className="relative z-10 max-w-6xl mx-auto">

                {/* HERO */}

                <div
                    className="
            rounded-[32px]

            border border-white/10

            bg-slate-900/70

            backdrop-blur-2xl

            p-6 md:p-8
          "
                >
                    <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-8">

                        {/* LEFT */}

                        <div>

                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/10 text-violet-300 text-sm mb-6">
                                <LuSparkles />
                                AI Powered Interview
                            </div>

                            <h1 className="text-4xl md:text-5xl font-black leading-tight">
                                {interview.role}
                            </h1>

                            <div className="flex flex-wrap gap-3 mt-8">

                                {interview.technologies.map(
                                    (tech) => (
                                        <span
                                            key={tech}
                                            className="
                        px-4 py-2

                        rounded-xl

                        bg-white/5

                        border border-white/10

                        text-sm text-slate-300
                      "
                                        >
                                            {tech}
                                        </span>
                                    )
                                )}
                            </div>
                        </div>

                        {/* RIGHT */}

                        <div className="grid sm:grid-cols-3 xl:grid-cols-1 gap-4 min-w-[260px]">

                            <MiniCard
                                icon={<LuBrain />}
                                title="Difficulty"
                                value={interview.difficulty}
                            />

                            <MiniCard
                                icon={<LuClock3 />}
                                title="Experience"
                                value={`${interview.experience} Years`}
                            />

                            <MiniCard
                                icon={"📅"}
                                title="Created"
                                value={new Date(
                                    interview.createdAt
                                ).toLocaleDateString()}
                            />
                        </div>
                    </div>
                </div>

                {/* QUESTIONS */}

                <div className="mt-10">

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">

                        <div>
                            <h2 className="text-3xl font-black">
                                AI Questions
                            </h2>

                            <p className="text-slate-400 mt-2">
                                Generate personalized interview questions instantly.
                            </p>
                        </div>

                        <div className="w-full sm:w-[260px]">
                            <Button
                                label={
                                    loading
                                        ? "Generating..."
                                        : "Generate Questions"
                                }
                                onClick={
                                    handleGenerateQuestions
                                }
                                disabled={loading}
                            />
                        </div>
                    </div>

                    {/* EMPTY */}

                    {!questions.length && (
                        <div
                            className="
                rounded-[28px]

                border border-dashed border-white/10

                bg-slate-900/40

                p-14

                text-center
              "
                        >
                            <div className="text-6xl mb-5">
                                🤖
                            </div>

                            <h3 className="text-2xl font-bold mb-3">
                                No Questions Generated
                            </h3>

                            <p className="text-slate-400 max-w-lg mx-auto">
                                Click the generate button to create personalized AI interview questions based on your role and technologies.
                            </p>
                        </div>
                    )}

                    {/* QUESTION LIST */}

                    <div className="space-y-5">

                        {questions.map(
                            (question, index) => (
                                <div
                                    key={question._id}
                                    className="
                    group

                    relative

                    overflow-hidden

                    rounded-3xl

                    border border-white/10

                    bg-slate-900/70

                    backdrop-blur-2xl

                    p-6

                    transition-all duration-300

                    hover:border-violet-500/30
                    hover:-translate-y-1
                  "
                                >
                                    {/* GLOW */}

                                    <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500" />

                                    <div className="relative z-10 flex items-start gap-5">

                                        {/* NUMBER */}

                                        <div
                                            className="
                        w-12 h-12

                        shrink-0

                        rounded-2xl

                        bg-gradient-to-br
                        from-violet-600
                        to-fuchsia-600

                        flex items-center justify-center

                        font-bold

                        shadow-lg shadow-violet-500/20
                      "
                                        >
                                            {index + 1}
                                        </div>

                                        {/* QUESTION */}

                                        <div>

                                            <p className="text-lg text-slate-200 leading-relaxed">
                                                {question.question}
                                            </p>

                                            <div className="mt-4">

                                                <span
                                                    className="
                            px-3 py-1

                            rounded-full

                            bg-violet-500/10

                            border border-violet-500/20

                            text-xs
                            text-violet-300
                          "
                                                >
                                                    {question.type}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

interface MiniCardProps {
    icon: React.ReactNode;

    title: string;

    value: string;
}

const MiniCard = ({
    icon,
    title,
    value,
}: MiniCardProps) => {
    return (
        <div
            className="
        rounded-2xl

        border border-white/10

        bg-white/5

        p-5
      "
        >
            <div className="text-violet-400 text-lg mb-3">
                {icon}
            </div>

            <p className="text-slate-400 text-sm">
                {title}
            </p>

            <h3 className="text-lg font-bold mt-1">
                {value}
            </h3>
        </div>
    );
};

export default InterviewDetails;