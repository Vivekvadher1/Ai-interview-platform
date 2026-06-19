import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import CodeEditor from "../../components/coding/CodeEditor";
import ConsolePanel from "../../components/coding/ConsolePanel";
import CodingToolbar from "../../components/coding/CodingToolbar";
import { runcode } from "../../services/codeExecutionService";
import { showInfoToast } from "../../utils/toast";
import InterviewTimer from "../interview/InterviewTimer";
import type { codingExample, CodingQuestion } from "../../types/coding";
import {
  getCodingQuestion,
  submitCodingAnswer,
} from "../../services/codingService";
import { workspaceStyles } from "../../styles/WorkspaceStyles";
import { LANGUAGE_MAP } from "../../constants/languages";

interface CodingWorkspaceProps {
  practiceMode?: boolean;
  practiceQuestion?: CodingQuestion;
}

const CodingWorkspace = ({
  practiceMode = false,
  practiceQuestion,
}: CodingWorkspaceProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const hasSubmittedRef = useRef(false);

  const [questionData, setQuestionData] = useState<CodingQuestion | null>(null);
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("");

  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);
  const stdin = "";

  // Retrieve routing and execution parameters from current location search parameters
  const queryParams = new URLSearchParams(location.search);
  const targetInterviewId = queryParams.get("interviewId");
  const fallbackIndex = parseInt(queryParams.get("index") || "0", 10);

  const sessionInterviewId = targetInterviewId || questionData?.interview || "";

  const answerKey = `interviewAnswers_${sessionInterviewId}`;
  const indexKey = `currentQuestionIndex_${sessionInterviewId}`;
  const timerKey = `interviewEndTime_${sessionInterviewId}`;
  // ---------------- Timer Effect ----------------
  useEffect(() => {
    if (!sessionInterviewId) return;

    const existingEndTime = localStorage.getItem(timerKey);

    if (!existingEndTime) {
      showInfoToast("Interview session expired");
      navigate(`/interview/session/${sessionInterviewId}`, {
        replace: true,
      });
    }
  }, [sessionInterviewId, timerKey, navigate]);


  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage);

    const starterCodes = questionData?.coding?.starterCode;

    if (!starterCodes) return;

    switch (newLanguage) {
      case "python":
        setCode(starterCodes.python || "");
        break;

      case "cpp":
        setCode(starterCodes.cpp || "");
        break;

      default:
        setCode(starterCodes.javascript || "");
    }
  };

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        if (practiceMode && practiceQuestion) {
          setQuestionData(practiceQuestion);

          setCode(practiceQuestion.coding?.starterCode?.javascript || "");

          setLanguage(practiceQuestion.coding?.language || "javascript");

          return;
        }

        if (!id) return;

        const data = await getCodingQuestion(id);

        setQuestionData(data);

        setCode(data.coding?.starterCode?.javascript || "");

        setLanguage(data.coding?.language || "javascript");
      } catch (error) {
        console.log(error);
      }
    };

    fetchQuestion();
  }, [id, practiceMode, practiceQuestion]);

  useEffect(() => {
    if (!questionData) return;

    console.log("===== CODING QUESTION RECEIVED =====");
    console.log(questionData);

    console.log("===== STARTER CODE =====");
    console.log(questionData.coding?.starterCode);

    console.log("===== CURRENT CODE STATE =====");
    console.log(code);
  }, [questionData, code]);

  // ---------------- RUN CODE ----------------

  const handleRunCode = async () => {
    try {
      setRunning(true);

      setOutput("Running code...");

      // Lookup directly from your constant map with a fallback
      const languageId = LANGUAGE_MAP[language.toLowerCase()] || 63;

      console.log({
        selectedLanguage: language,
        languageId,
      });

      const result = await runcode({
        source_code: code,
        language_id: languageId,
        stdin,
      });

      if (result.stdout) {
        setOutput(result.stdout);
      } else if (result.compile_output) {
        setOutput(result.compile_output);
      } else if (result.stderr) {
        setOutput(result.stderr);
      } else {
        setOutput("No output received.");
      }
    } catch (error) {
      console.log(error);

      setOutput("Failed to execute code");
    } finally {
      setRunning(false);
    }
  };

  // -------------- Submit Code ---------------

  const handleSubmitCode = async () => {
    if (practiceMode) {
      showInfoToast("Practice code submitted 🚀");
      return;
    }
    if (hasSubmittedRef.current) return;
    hasSubmittedRef.current = true;
    try {
      if (!id || !questionData) return;


      await submitCodingAnswer({
        interviewId: sessionInterviewId,
        questionId: questionData._id,
        code,
        language,
        output,
      });

      // Save a placeholder response to answers array for the coding type to keep things aligned
      const savedAnswersStr = sessionStorage.getItem(answerKey);
      if (savedAnswersStr) {
        const structuralAnswers = JSON.parse(savedAnswersStr);

        structuralAnswers[fallbackIndex] = code.trim();

        sessionStorage.setItem(answerKey, JSON.stringify(structuralAnswers));
      }

      sessionStorage.setItem(`${indexKey}_completed`, "true");

      sessionStorage.setItem(indexKey, (fallbackIndex + 1).toString());

      showInfoToast("Code Submitted Successfully 🚀");

      navigate(`/interview/session/${sessionInterviewId}`);
    } catch (error) {
      console.log(error);
      hasSubmittedRef.current = false;
    }
  };

  // ---------------- LOADING ----------------
  if (!questionData) {
    return (
      <div className="h-screen bg-[#040815] flex flex-col items-center justify-center text-slate-400 gap-3">
        <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-sm font-medium tracking-wide animate-pulse">
          Loading coding workspace...
        </span>
      </div>
    );
  }

  return (
    <div className={workspaceStyles.layoutWrapper}>
      {/* MASTER CODESPACE GRID */}
      <div className={workspaceStyles.workspaceGrid}>
        {/* LEFT PANEL: PROBLEM INSTRUCTIONS */}
        <div className={workspaceStyles.leftProblemPanel}>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-black mb-4 sm:mb-6 tracking-tight text-white">
            {questionData.question}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
            {questionData.expectedAnswer}
          </p>

          {/* DYNAMIC CASE EXAMPLES */}
          {questionData.coding?.examples &&
            questionData.coding.examples.length > 0 && (
              <div className="mt-6 sm:mt-8 space-y-4">
                <h2 className="text-base sm:text-lg font-bold tracking-wide border-b border-white/5 pb-2">
                  Examples
                </h2>
                {questionData.coding.examples.map(
                  (example: codingExample, index: number) => (
                    <div key={index} className={workspaceStyles.exampleCard}>
                      <p className="font-mono text-slate-300">
                        <span className="font-bold text-violet-400">
                          Input:
                        </span>{" "}
                        {example.input}
                      </p>
                      <p className="font-mono text-slate-300 mt-1.5">
                        <span className="font-bold text-fuchsia-400">
                          Output:
                        </span>{" "}
                        {example.output}
                      </p>
                      {example.explanation && (
                        <p className="text-xs text-slate-400 mt-2 border-t border-white/[0.04] pt-2 italic">
                          {example.explanation}
                        </p>
                      )}
                    </div>
                  ),
                )}
              </div>
            )}

          {/* CONSTRAINTS */}
          {questionData.coding?.constraints &&
            questionData.coding.constraints.length > 0 && (
              <div className="mt-6 sm:mt-8">
                <h2 className="text-base sm:text-lg font-bold tracking-wide border-b border-white/5 pb-2 mb-3">
                  Constraints
                </h2>
                <ul className="space-y-2 font-mono text-xs sm:text-sm text-slate-400">
                  {questionData.coding.constraints.map(
                    (constraint: string, index: number) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-violet-500 mt-0.5">•</span>
                        <span>{constraint}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            )}
        </div>

        {/* RIGHT PANEL: DEV TERMINAL & EDITOR */}
        <div className={workspaceStyles.rightEditorPanel}>
          {/* SECURE HEADER RUNTIME STATUS */}
          <div className={workspaceStyles.header}>
            <h2 className="text-sm sm:text-base font-bold tracking-wide text-slate-200">
              Interactive Dev Terminal
            </h2>
            <div className="w-[120px] sm:w-[140px]">
              {!practiceMode && (
                <InterviewTimer
                  onTimeUp={handleSubmitCode}
                  interviewId={sessionInterviewId}
                  variant="compact"
                />
              )}
            </div>
          </div>

          {/* ENVIRONMENT TOOLBAR */}
          <CodingToolbar
            language={language}
            setLanguage={handleLanguageChange}
            running={running}
            onRun={handleRunCode}
            onSubmit={handleSubmitCode}
          />

          {/* MONACO CODE EDITOR LAYER */}
          <div className="flex-1 overflow-hidden relative min-h-[300px] md:min-h-0 bg-[#1e1e1e]">
            <CodeEditor code={code} language={language} onChange={setCode} />
          </div>

          {/* VIRTUAL TERMINAL OUTPUT PANEL */}
          <div className={workspaceStyles.consoleWrapper}>
            <ConsolePanel output={output} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodingWorkspace;
