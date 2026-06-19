import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { showErrorToast } from "../../utils/toast";
import { generateCodingQuestion } from "../../services/practiceCodingService";
import { CodingPracticeHomeStyle } from "../../styles/CodingPracticeStyles";

const SKILLS = [
  "Arrays",
  "Strings",
  "Linked Lists",
  "Stacks",
  "Queues",
  "Trees",
  "Recursion",
  "Dynamic Programming",
];
const DIFFICULTIES = ["Easy", "Medium", "Hard"];
const LANGUAGES = ["JavaScript", "TypeScript", "Python", "Java"];

const CodingPracticeHome = () => {
  const navigate = useNavigate();

  const [skill, setSkill] = useState("Arrays");
  const [difficulty, setDifficulty] = useState("Easy");
  const [language, setLanguage] = useState("JavaScript");
  const [loading, setLoading] = useState(false);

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
      console.error("Sandbox generation pipeline error:", error);
      showErrorToast("Failed to generate coding question");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={CodingPracticeHomeStyle.container}>
      <div className={CodingPracticeHomeStyle.wrapper}>
        
        {/* Header Metadata Block */}
        <div className={CodingPracticeHomeStyle.headerContainer}>
          <h1 className={CodingPracticeHomeStyle.headerTitle}>
            Coding Practice
          </h1>
          <p className={CodingPracticeHomeStyle.headerSubtitle}>
            Solve coding challenges and improve problem solving skills.
          </p>
        </div>

        {/* Configuration Setup Card Dashboard */}
        <div className={CodingPracticeHomeStyle.cardContainer}>
          <div className={CodingPracticeHomeStyle.cardGlowLine} />

          {/* Skill Domain Section */}
          <div className={CodingPracticeHomeStyle.sectionBlock}>
            <label className={CodingPracticeHomeStyle.sectionLabel}>
              Select Language / Domain
            </label>
            <div className={CodingPracticeHomeStyle.skillsGrid}>
              {SKILLS.map((item) => (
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

          {/* Programming Languages Section */}
          <div className={CodingPracticeHomeStyle.sectionBlock}>
            <label className={CodingPracticeHomeStyle.sectionLabel}>
              Programming Language
            </label>
            <div className={CodingPracticeHomeStyle.languagesGrid}>
              {LANGUAGES.map((item) => (
                <button
                  key={item}
                  disabled={loading}
                  onClick={() => setLanguage(item)}
                  className={`
                    ${CodingPracticeHomeStyle.baseButton}
                    ${language === item ? CodingPracticeHomeStyle.activeLanguageButton : CodingPracticeHomeStyle.inactiveButton}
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
              {DIFFICULTIES.map((item) => (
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

          {/* Core Action Trigger Call To Action */}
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
                <span className={CodingPracticeHomeStyle.loadingSpinnerWrapper}>
                  <svg
                    className={CodingPracticeHomeStyle.loadingSpinnerIcon}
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