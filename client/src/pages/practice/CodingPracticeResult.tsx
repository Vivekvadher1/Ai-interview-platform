import { useLocation, useNavigate } from "react-router-dom";
import { CodingPracticeResultStyles } from "../../styles/CodingPracticeResultStyles";
import type { CodingResultState } from "../../types/practiceCoding";

const CodingPracticeResult = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state as CodingResultState;

  const {
    question,
    code,

    passed,
    total,
    score,
    results,
  } = state;

  // Safeguard Intermediary State Protection Router
  if (!question) {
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

  // Determine pass threshold status color state rules
  const runsPassedFully = passed === total;

  // Submission Verdict Banner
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

        {/* Results Metadata Summary Core Dashboard Split */}
        <div className={CodingPracticeResultStyles.summarySplitGrid}>
          {/* Status Feedback Card */}
          <div className={CodingPracticeResultStyles.cardContainer}>
            <div className={CodingPracticeResultStyles.cardGlowLine} />
            <div className="text-5xl mb-3 animate-bounce">
              {passed === total ? "🏆" : "⚡"}
            </div>
            <h2 className={CodingPracticeResultStyles.statusSuccessHeading}>
              {verdict}
              {/* {passed === total ? "All Test Cases Passed" : "Partial Solution"} */}
            </h2>
            <p className={CodingPracticeResultStyles.statusSuccessSubtitle}>
              Your solution framework was parsed and evaluated successfully.
            </p>
          </div>

          {/* Metrics Metrics Score Card */}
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

        {/* Comprehensive Blueprint Container */}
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

        {/* Test Case Results */}
        {/* <div className={CodingPracticeResultStyles.blockPanelCard}>
          <h3 className={CodingPracticeResultStyles.panelHeading}>
            Test Case Results
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {results?.map((test, index) => (
              <div
                key={index}
                className={`
      rounded-2xl border p-4 transition-all duration-300
      ${test.passed
                    ? "border-emerald-500/30 bg-emerald-500/5"
                    : "border-red-500/30 bg-red-500/5"
                  }
    `}
              >
                <div className="flex items-center justify-between mb-4 gap-2">
                  <h4 className="font-semibold text-white ">
                    Test Case #{index + 1}
                  </h4>

                  <span
                    className={`
          px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide
          ${test.passed
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-red-500/20 text-red-400"
                      }
        `}
                  >
                    {test.passed ? "PASSED" : "FAILED"}
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-slate-500 text-xs uppercase mb-1">
                      Input
                    </p>
                    <div className="rounded-lg bg-black/20 p-2 text-slate-200 font-mono text-xs break-all">
                      {test.input}
                    </div>
                  </div>

                  <div>
                    <p className="text-slate-500 text-xs uppercase mb-1">
                      Expected
                    </p>
                    <div className="rounded-lg bg-black/20 p-2 text-emerald-400 font-mono text-xs break-all">
                      {test.expected || "(empty)"}
                    </div>
                  </div>

                  <div>
                    <p className="text-slate-500 text-xs uppercase mb-1">
                      Actual
                    </p>
                    <div
                      className={`
            rounded-lg bg-black/20 p-2 font-mono text-xs break-all
            ${test.passed ? "text-emerald-400" : "text-red-400"}
          `}
                    >
                      {test.actual || "(empty)"}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div> */}
        
        <div className={CodingPracticeResultStyles.blockPanelCard}>
          <h3 className={CodingPracticeResultStyles.panelHeading}>
            Hidden Test Evaluation
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {results?.map((test, index) => (
              <div
                key={index}
                className={`
          flex items-center justify-between
          rounded-xl border px-4 py-3

          ${
            test.passed
              ? "border-emerald-500/30 bg-emerald-500/5"
              : "border-red-500/30 bg-red-500/5"
          }
        `}
              >
                <div>
                  <p className="font-medium text-white">
                    Hidden Test #{index + 1}
                  </p>

                  <p className="text-xs text-slate-400">
                    Internal validation case
                  </p>
                </div>

                <div
                  className={`
            text-sm font-bold

            ${test.passed ? "text-emerald-400" : "text-red-400"}
          `}
                >
                  {test.passed ? "PASSED" : "FAILED"}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Source Text Code Sandbox Container */}
        <div className={CodingPracticeResultStyles.blockPanelCard}>
          <h3 className={CodingPracticeResultStyles.panelHeading}>
            Submitted Infrastructure Code
          </h3>
          <pre className={CodingPracticeResultStyles.sourceCodeBlock}>
            <code>{code}</code>
          </pre>
        </div>

        {/* Context Control Actions Row Footer */}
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
