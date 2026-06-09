import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { generatePracticeQuestion } from "../../services/practiceService";
import { showErrorToast } from "../../utils/toast";
import { PracticeHomeStyles } from "../../styles/PracticeHomeStyles";


const popularSkills = [
    "React",
    "Node.js",
    "JavaScript",
    "TypeScript",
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

    const [isEditingCustom, setIsEditingCustom] = useState(false);
    const [customInput, setCustomInput] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isEditingCustom && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isEditingCustom]);

    const handleCustomSkillSubmit = () => {
        if (customInput.trim()) {
            setSkill(customInput.trim());
        } else if (!popularSkills.includes(skill)) {
            setSkill(popularSkills[0]);
        }
        setIsEditingCustom(false);
    };

    const handleStartPractice = async () => {
        if (loading) return;

        try {
            setLoading(true);

            const response = await generatePracticeQuestion({
                skill,
                difficulty,
            });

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
            showErrorToast("Failed to generate practice question");
        } finally {
            setLoading(false);
        }
    };

    const isCurrentSkillCustom = !popularSkills.includes(skill);

    return (
        <div className={PracticeHomeStyles.container}>
            <div className={PracticeHomeStyles.wrapper}>
                {/* Header Section */}
                <div className={PracticeHomeStyles.headerContainer}>
                    <h1 className={PracticeHomeStyles.headerTitle}>Practice Mode</h1>
                    <p className={PracticeHomeStyles.headerSubtitle}>
                        Sharpen your technical edge and refine your pacing using dynamically
                        tailored, AI-generated questions.
                    </p>
                </div>

                {/* Card Component */}
                <div className={PracticeHomeStyles.cardContainer}>
                    <div className={PracticeHomeStyles.cardGlowLine} />

                    {/* Skill Selection Section */}
                    <div className={PracticeHomeStyles.sectionBlock}>
                        <div className={PracticeHomeStyles.sectionHeaderRow}>
                            <label className={PracticeHomeStyles.sectionLabel}>
                                Select Domain Expertise
                            </label>
                            {isCurrentSkillCustom && (
                                <span className={PracticeHomeStyles.badgeCustom}>CUSTOM SKILL ROUTE</span>
                            )}
                        </div>

                        <div className={PracticeHomeStyles.skillsGrid}>
                            {popularSkills.map((item) => (
                                <button
                                    key={item}
                                    disabled={loading}
                                    onClick={() => {
                                        setSkill(item);
                                        setIsEditingCustom(false);
                                    }}
                                    className={`
                    ${PracticeHomeStyles.baseButton} 
                    ${skill === item && !isEditingCustom ? PracticeHomeStyles.activeSkillButton : PracticeHomeStyles.inactiveButton}
                  `}
                                >
                                    {item}
                                </button>
                            ))}

                            {/* Seamless Dynamic Input Integration Switch */}
                            {isEditingCustom ? (
                                <input
                                    ref={inputRef}
                                    type="text"
                                    placeholder="Type skill & press Enter..."
                                    value={customInput}
                                    disabled={loading}
                                    onChange={(e) => setCustomInput(e.target.value)}
                                    onBlur={handleCustomSkillSubmit}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") handleCustomSkillSubmit();
                                    }}
                                    className={PracticeHomeStyles.customInput}
                                />
                            ) : (
                                <button
                                    type="button"
                                    disabled={loading}
                                    onClick={() => {
                                        setIsEditingCustom(true);
                                        setCustomInput(isCurrentSkillCustom ? skill : "");
                                    }}
                                    className={`
                    ${PracticeHomeStyles.baseButton} 
                    ${isCurrentSkillCustom ? PracticeHomeStyles.activeCustomButton : PracticeHomeStyles.inactiveCustomButton}
                  `}
                                >
                                    {isCurrentSkillCustom ? (
                                        <span className="truncate max-w-[150px]">
                                            Skill: {skill}
                                        </span>
                                    ) : (
                                        <>
                                            <span className="text-base font-light opacity-80">+</span>{" "}
                                            Other Focus
                                        </>
                                    )}
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Difficulty Tier Section */}
                    <div className={PracticeHomeStyles.sectionBlock}>
                        <label className={PracticeHomeStyles.sectionLabel + " mb-5"}>
                            Difficulty Tier
                        </label>

                        <div className={PracticeHomeStyles.difficultyGrid}>
                            {difficulties.map((item) => (
                                <button
                                    key={item}
                                    disabled={loading}
                                    onClick={() => setDifficulty(item)}
                                    className={`
                    ${PracticeHomeStyles.baseButton} 
                    ${difficulty === item ? PracticeHomeStyles.activeDifficultyButton : PracticeHomeStyles.inactiveButton}
                  `}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Core Action Trigger Button */}
                    <div className={PracticeHomeStyles.actionButtonWrapper}>
                        {loading && <div className={PracticeHomeStyles.actionButtonGlowPulse} />}
                        <button
                            onClick={handleStartPractice}
                            disabled={loading}
                            className={PracticeHomeStyles.actionButton}
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg
                                        className="animate-spin h-5 w-5 text-white"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                    >
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                        />
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                        />
                                    </svg>
                                    Assembling Custom Matrix...
                                </span>
                            ) : (
                                "Initialize Practice Session"
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PracticeHome;
