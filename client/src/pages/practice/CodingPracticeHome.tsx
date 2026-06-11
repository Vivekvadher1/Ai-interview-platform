import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { showErrorToast } from "../../utils/toast";
import { generateCodingQuestion } from "../../services/practiceCodingService";
import { CodingPracticeHomeStyle } from "../../styles/CodingPracticeHomeStyles";

const skills = [
  "Arrays",
  "Strings",
  "Linked Lists",
  "Stacks",
  "Queues",
  "Trees",
  "Recursion",
  "Dynamic Programming",
];
const difficulties = ["Easy", "Medium", "Hard"];
const languages = ["JavaScript", "TypeScript", "Python", "Java"];


const CodingPracticeHome = () => {
  const navigate = useNavigate();

  const [skill, setSkill] = useState("DSA");
  const [difficulty, setDifficulty] = useState("Easy");
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("JavaScript");

  const handleStart = async () => {
    try {
      setLoading(true);

      const response = await generateCodingQuestion({
        skill,
        difficulty,
        language,
      });

      navigate("/practice/coding-session", {
        state: response,
      });
    } catch (error) {
      console.error(error);
      showErrorToast("Failed to generate coding question");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className={CodingPracticeHomeStyle.container}>
      <div className={CodingPracticeHomeStyle.wrapper}>
        {/* Header Section */}
        <div className={CodingPracticeHomeStyle.headerContainer}>
          <h1 className={CodingPracticeHomeStyle.headerTitle}>
            Coding Practice
          </h1>
          <p className={CodingPracticeHomeStyle.headerSubtitle}>
            Solve coding challenges and improve problem solving skills.
          </p>
        </div>

        {/* Setup Card Dashboard */}
        <div className={CodingPracticeHomeStyle.cardContainer}>
          <div className={CodingPracticeHomeStyle.cardGlowLine} />

          {/* Skill Domain Section */}
          <div className={CodingPracticeHomeStyle.sectionBlock}>
            <label className={CodingPracticeHomeStyle.sectionLabel}>
              Select Language / Domain
            </label>
            <div className={CodingPracticeHomeStyle.skillsGrid}>
              {skills.map((item) => (
                <button
                  key={item}
                  disabled={loading}
                  onClick={() => setSkill(item)}
                  className={`
                    ${CodingPracticeHomeStyle.baseButton} 
                    ${skill === item ? CodingPracticeHomeStyle.activeSkillButton : CodingPracticeHomeStyle.inactiveButton}
                  `}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className={CodingPracticeHomeStyle.sectionBlock}>
            <label className={CodingPracticeHomeStyle.sectionLabel}>
              Programming Language
            </label>

            <div className={CodingPracticeHomeStyle.skillsGrid}>
              {languages.map((item) => (
                <button
                  key={item}
                  disabled={loading}
                  onClick={() => setLanguage(item)}
                  className={`
                    ${CodingPracticeHomeStyle.baseButton}
                    ${language === item
                      ? CodingPracticeHomeStyle.activeSkillButton
                      : CodingPracticeHomeStyle.inactiveButton
                    }
                `}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          {/* Difficulty Tier Section */}
          <div className={CodingPracticeHomeStyle.sectionBlock}>
            <label className={CodingPracticeHomeStyle.sectionLabel}>
              Complexity Tier
            </label>
            <div className={CodingPracticeHomeStyle.difficultyGrid}>
              {difficulties.map((item) => (
                <button
                  key={item}
                  disabled={loading}
                  onClick={() => setDifficulty(item)}
                  className={`
                    ${CodingPracticeHomeStyle.baseButton} 
                    ${difficulty === item ? CodingPracticeHomeStyle.activeDifficultyButton : CodingPracticeHomeStyle.inactiveButton}
                  `}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Core Action Trigger Submit Button */}
          <div className={CodingPracticeHomeStyle.actionButtonWrapper}>
            {loading && (
              <div className={CodingPracticeHomeStyle.actionButtonGlowPulse} />
            )}
            <button
              onClick={handleStart}
              disabled={loading}
              className={CodingPracticeHomeStyle.actionButton}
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
                  Compiling Sandbox environment...
                </span>
              ) : (
                "Start Coding Practice"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodingPracticeHome;
