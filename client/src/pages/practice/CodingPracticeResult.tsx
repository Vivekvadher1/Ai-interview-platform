import { useLocation, useNavigate } from "react-router-dom";
import type { CodingResultState } from "../../types/practiceCoding";
import { CodingPracticeResultStyles } from "../../styles/CodingPracticeStyles";

const CodingPracticeResult = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state as CodingResultState;

  // Safeguard Intermediary State Protection Router
  if (!state || !state.question) {
    return (
      <div className={CodingPracticeResultStyles.fallbackContainer}>
        <div className="text-center">
          <p className="text-slate-400 mb-5 font-medium">
            No results profile context found.
          </p>
          <button
            onClick={() => navigate("/practice")}
            className={CodingPracticeResultStyles.fallbackButton}
          >
            Back To Practice
          </button>
        </div>
      </div>
    );
  }

  const { question, code, passed, total, score, results } = state;

  const runsPassedFully = passed === total;

  // Evaluated Verdict Strings Mapping Engine
  const verdict =
    passed === total
      ? "Accepted"
      : passed > 0
      ? "Partially Accepted"
      : "Failed";

  return (
    <div className={CodingPracticeResultStyles.container}>
      <div className={CodingPracticeResultStyles.wrapper}>
        
        {/* Workspace Dynamic Header */}
        <div className={CodingPracticeResultStyles.headerContainer}>
          <h1 className={CodingPracticeResultStyles.headerTitle}>
            Coding Result
          </h1>
          <p className={CodingPracticeResultStyles.headerSubtitle}>
            Compilation and validation analytics overview
          </p>
        </div>

        {/* Results Metadata Summary Core Dashboard Grid */}
        <div className={CodingPracticeResultStyles.summarySplitGrid}>
          
          {/* Status Feedback Context Card */}
          <div className={CodingPracticeResultStyles.cardContainer}>
            <div className={CodingPracticeResultStyles.cardGlowLine} />
            <div className="text-5xl mb-3 animate-bounce select-none">
              {passed === total ? "🏆" : passed > 0 ? "⚡" : "❌"}
            </div>
            <h2 className={CodingPracticeResultStyles.statusHeading(verdict)}>
              {verdict}
            </h2>
            <p className={CodingPracticeResultStyles.statusSubtitle}>
              Your solution framework was parsed and evaluated successfully.
            </p>
          </div>

          {/* Core Analytics Quantitative Metrics Card */}
          <div className={CodingPracticeResultStyles.cardContainer}>
            <div className={CodingPracticeResultStyles.cardGlowLine} />
            <div className={CodingPracticeResultStyles.scoreMetricDisplay}>
              {score}
              <span className="text-lg sm:text-xl text-slate-500 font-medium">
                /10
              </span>
            </div>
            <p className={CodingPracticeResultStyles.scoreMetricLabel}>
              Algorithmic Score Rank
            </p>

            <div
              className={`
                ${CodingPracticeResultStyles.casesPillBase}
                ${runsPassedFully ? CodingPracticeResultStyles.casesPillFullPass : CodingPracticeResultStyles.casesPillPartialPass}
              `}
            >
              Passed {passed} / {total} Test Conditions
            </div>
          </div>
        </div>

        {/* Challenge Prompt Statement Blueprint Block */}
        <div className={CodingPracticeResultStyles.blockPanelCard}>
          <h3 className={CodingPracticeResultStyles.panelHeading}>
            Problem Statement
          </h3>
          <div className={CodingPracticeResultStyles.preTextWrapper}>
            <p className={CodingPracticeResultStyles.narrativeParagraph}>
              {question.question}
            </p>
          </div>
        </div>

        {/* Comprehensive Test Assertions Pipeline Results View */}
        <div className={CodingPracticeResultStyles.blockPanelCard}>
          <h3 className={CodingPracticeResultStyles.panelHeading}>
            Hidden Test Evaluation
          </h3>

          <div className={CodingPracticeResultStyles.assertionsMatrixGrid}>
            {results?.map((test, index) => (
              <div
                key={index}
                className={CodingPracticeResultStyles.assertionItemRow(test.passed)}
              >
                <div>
                  <p className="font-semibold text-sm text-white">
                    Hidden Test #{index + 1}
                  </p>
                  <p className="text-[11px] font-bold tracking-wide uppercase text-slate-500 mt-0.5">
                    Internal validation case
                  </p>
                </div>

                <div className={CodingPracticeResultStyles.assertionBadgeLabel(test.passed)}>
                  {test.passed ? "PASSED" : "FAILED"}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Source Code Preservation Repository Sandbox Window */}
        <div className={CodingPracticeResultStyles.blockPanelCard}>
          <h3 className={CodingPracticeResultStyles.panelHeading}>
            Submitted Infrastructure Code
          </h3>
          <pre className={CodingPracticeResultStyles.sourceCodeBlock}>
            <code>{code}</code>
          </pre>
        </div>

        {/* Form Footer Action Layout Core Buttons Block */}
        <div className={CodingPracticeResultStyles.actionsFooterRow}>
          <button
            onClick={() => navigate("/practice/coding")}
            className={CodingPracticeResultStyles.ctaPrimaryButton}
          >
            New Practice Matrix
          </button>

          <button
            onClick={() => navigate(-1)}
            className={CodingPracticeResultStyles.ctaSecondaryButton}
          >
            Back to Editor Workspace
          </button>
        </div>

      </div>
    </div>
  );
};

export default CodingPracticeResult;