import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generatePracticeQuestion } from "../../services/practiceService";
import { showErrorToast } from "../../utils/toast";

const skills = [
    "React",
    "Node.js",
    "JavaScript",
    "TypeScript",
    "MongoDB",
    "Express",
    "System Design",
    "DSA",
    "Behavioral",
];

const difficulties = ["Easy", "Medium", "Hard"];

const PracticeHome = () => {
    const navigate = useNavigate();

    const [skill, setSkill] = useState("React");
    const [difficulty, setDifficulty] = useState("Medium");
    const [loading, setLoading] = useState(false);

    const handleStartPractice = async () => {
        if (loading) {
            return;
        }
        try {
            setLoading(true);

            const response = await generatePracticeQuestion(
                {
                    skill,
                    difficulty
                }
            );

            if (!response?.question) {
                throw new Error("Invalid question received");
            }

            navigate("/practice/session", {
                state: {
                    question: response.question,
                    skill,
                    difficulty,
                },
            });
        } catch (error) {
            console.error(error);

            showErrorToast(
                "Failed to generate practice question"
            );
        } finally {
            setLoading(false);
        }
    };



    return (
        <div className="min-h-screen bg-[#040815] px-4 py-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}

                <div className="mb-10">
                    <h1 className="text-4xl font-black text-white">
                        Practice Mode
                    </h1>

                    <p className="text-slate-400 mt-2">
                        Improve your interview skills with
                        AI-generated questions.
                    </p>
                </div>

                {/* Main Card */}

                <div className="bg-[#0b1020] border border-white/10 rounded-3xl p-8">
                    {/* Skill */}

                    <div className="mb-8">
                        <label className="block text-sm font-semibold text-slate-300 mb-3">
                            Select Skill
                        </label>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {skills.map((item) => (
                                <button
                                    key={item}
                                    onClick={() => setSkill(item)}
                                    className={`p-3 rounded-xl border transition-all ${skill === item
                                        ? "bg-violet-600 border-violet-500 text-white"
                                        : "bg-slate-900 border-slate-800 text-slate-400"
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Difficulty */}

                    <div className="mb-10">
                        <label className="block text-sm font-semibold text-slate-300 mb-3">
                            Difficulty
                        </label>

                        <div className="flex gap-3">
                            {difficulties.map((item) => (
                                <button
                                    key={item}
                                    onClick={() => setDifficulty(item)}
                                    className={`px-6 py-3 rounded-xl border transition-all ${difficulty === item
                                        ? "bg-fuchsia-600 border-fuchsia-500 text-white"
                                        : "bg-slate-900 border-slate-800 text-slate-400"
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* CTA */}

                    <button
                        onClick={handleStartPractice}
                        disabled={loading}
                        className="
              w-full
              py-4
              rounded-2xl
              font-bold
              text-white
              bg-gradient-to-r
              from-violet-600
              to-fuchsia-600
              hover:opacity-90
              transition
              disabled:opacity-50
            "
                    >
                        {loading
                            ? "Generating Question..."
                            : "Start Practice"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PracticeHome;