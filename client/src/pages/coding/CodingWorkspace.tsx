import { useEffect, useState } from "react";

import { useLocation, useNavigate, useParams } from "react-router-dom";

import CodeEditor from "../../components/coding/CodeEditor";

import ConsolePanel from "../../components/coding/ConsolePanel";

import CodingToolbar from "../../components/coding/CodingToolbar";

import { runcode } from "../../services/codeExecutionService";

import {
  getCodingQuestion,
  submitCodingAnswer,
} from "../../services/codingService";

import { showInfoToast } from "../../utils/toast";

import InterviewTimer from "../interview/InterviewTimer";

import type { codingExample, CodingQuestion } from "../../types/coding";

const styles = {
  layoutWrapper:
    "min-h-screen md:h-screen bg-[#040815] text-white flex flex-col overflow-x-hidden",
  workspaceGrid: "flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden",
  leftProblemPanel:
    "col-span-1 md:col-span-5 lg:col-span-4 border-b md:border-b-0 md:border-r border-white/10 bg-[#0b1020] overflow-y-auto p-4 sm:p-6",
  rightEditorPanel:
    "col-span-1 md:col-span-7 lg:col-span-8 flex flex-col min-h-[500px] md:min-h-0 overflow-hidden",
  header:
    "h-16 border-b border-white/10 bg-[#0d1117] px-4 sm:px-6 flex items-center justify-between shrink-0",
  exampleCard:
    "bg-black/20 border border-white/10 rounded-xl p-3 sm:p-4 text-xs sm:text-sm",
  consoleWrapper:
    "h-48 sm:h-56 md:h-[220px] border-t border-white/10 shrink-0 bg-[#090d16]",
};

const CodingWorkspace = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [questionData, setQuestionData] = useState<CodingQuestion | null>(null);
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);
  const [stdin] = useState("");

  // Retrieve routing and execution parameters from current location search parameters
  const queryParams = new URLSearchParams(location.search);
  const targetInterviewId = queryParams.get("interviewId");
  const fallbackIndex = parseInt(queryParams.get("index") || "0", 10);

  // ---------------- Timer Effect ----------------
  useEffect(() => {
    const existingEndTime = localStorage.getItem("interviewEndTime");
    if (!existingEndTime) {
      const endTime = Date.now() + 15 * 60 * 1000;
      localStorage.setItem("interviewEndTime", endTime.toString());
    }
  }, []);

  // ---------------- FETCH QUESTION ----------------

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        if (!id) {
          setQuestionData({
            _id: "temp-question-id",
            interview: "temp-interview-id",
            question: "Two Sum",
            expectedAnswer:
              "Find indices of two numbers that add up to target.",

            coding: {
              language: "javascript",

              starterCode: `function twoSum(nums, target) {\n\n}`,

              constraints: [
                "2 <= nums.length <= 1000",
                "-10^9 <= nums[i] <= 10^9",
              ],

              examples: [
                {
                  input: "[2,7,11,15], 9",
                  output: "[0,1]",
                  explanation: "nums[0] + nums[1] = 9",
                },
              ],
            },
          });

          setCode(`function twoSum(nums, target) {\n\n}`);
          setLanguage("javascript");
          return;
        }

        // ---------------- DYNAMIC MODE ----------------

        const data = await getCodingQuestion(id);

        setQuestionData(data);

        setCode(data.coding?.starterCode || "");

        setLanguage(data.coding?.language || "javascript");
      } catch (error) {
        console.log(error);
      }
    };

    fetchQuestion();
  }, [id]);

  // ---------------- LANGUAGE IDS ----------------

  const getLanguageId = (lang: string) => {
    switch (lang) {
      case "javascript":
        return 63;

      case "python":
        return 71;

      case "java":
        return 62;

      case "cpp":
        return 54;

      default:
        return 63;
    }
  };

  // ---------------- RUN CODE ----------------

  const handleRunCode = async () => {
    try {
      setRunning(true);

      setOutput("Running code...");

      const result = await runcode({
        source_code: code,
        language_id: getLanguageId(language),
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
    try {
      if (!id || !questionData) return;

      const sessionInterviewId = targetInterviewId || questionData.interview;

      await submitCodingAnswer({
        interviewId: sessionInterviewId,
        questionId: questionData._id,
        code,
        language,
        output,
      });

      // Save a placeholder response to answers array for the coding type to keep things aligned
      const savedAnswersStr = sessionStorage.getItem("interviewAnswers");
      if (savedAnswersStr) {
        const structuralAnswers = JSON.parse(savedAnswersStr);
        structuralAnswers[fallbackIndex] = "Coding Solution Submitted ✅";
        sessionStorage.setItem(
          "interviewAnswers",
          JSON.stringify(structuralAnswers),
        );
      }

      // Advance the session storage index past this question before navigating back
      const nextIndex = fallbackIndex + 1;
      sessionStorage.setItem("currentQuestionIndex", nextIndex.toString());

      showInfoToast("Code Submitted Successfully 🚀");

      navigate(`/interview/session/${sessionInterviewId}`);
    } catch (error) {
      console.log(error);
    }
  };

  // -------------- Submit Code ---------------

  // const handleSubmitCode = async () => {
  //     try {

  //         if (!id || !questionData) return;

  //         await submitCodingAnswer({
  //             interviewId: questionData.interview,

  //             questionId: questionData._id,

  //             code,

  //             language,

  //             output,
  //         });

  //         // ---------------- GET CURRENT INDEX ----------------

  //         const savedIndex =
  //             sessionStorage.getItem(
  //                 "currentQuestionIndex"
  //             );

  //         // ---------------- MOVE TO NEXT QUESTION ----------------

  //         const nextIndex =
  //             savedIndex
  //                 ? Number(savedIndex) + 1
  //                 : 1;

  //         sessionStorage.setItem(
  //             "currentQuestionIndex",
  //             nextIndex.toString()
  //         );

  //         showInfoToast(
  //             "Code Submitted Successfully 🚀"
  //         );

  //         // ---------------- GO BACK TO INTERVIEW ----------------

  //         navigate(
  //             `/interview/session/${questionData.interview}`
  //         );

  //     } catch (error) {

  //         console.log(error);
  //     }
  // };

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

  // return (
  //     <div className="h-screen bg-[#040815] text-white overflow-hidden flex">
  //         {/* LEFT PANEL */}
  //         <div className="w-[38%] border-r border-white/10 bg-[#0b1020] overflow-y-auto">
  //             <div className="p-6">
  //                 {/* TITLE */}
  //                 <h1 className="text-3xl font-black mb-6">{questionData.question}</h1>

  //                 {/* DESCRIPTION */}
  //                 <p className="text-slate-300 leading-relaxed">
  //                     {questionData.expectedAnswer}
  //                 </p>

  //                 {/* EXAMPLES */}
  //                 <div className="mt-8 space-y-4">
  //                     <h2 className="text-lg font-bold">Examples</h2>

  //                     {questionData.coding?.examples?.map(
  //                         (example: codingExample, index: number) => (
  //                             <div
  //                                 key={index}
  //                                 className="bg-black/20 border border-white/10 rounded-xl p-4"
  //                             >
  //                                 <p className="text-sm text-slate-300">
  //                                     <span className="font-bold text-white">Input:</span>{" "}
  //                                     {example.input}
  //                                 </p>

  //                                 <p className="text-sm text-slate-300 mt-2">
  //                                     <span className="font-bold text-white">Output:</span>{" "}
  //                                     {example.output}
  //                                 </p>

  //                                 <p className="text-sm text-slate-400 mt-2">
  //                                     {example.explanation}
  //                                 </p>
  //                             </div>
  //                         ),
  //                     )}
  //                 </div>

  //                 {/* CONSTRAINTS */}
  //                 <div className="mt-8">
  //                     <h2 className="text-lg font-bold mb-3">Constraints</h2>

  //                     <ul className="space-y-2 text-sm text-slate-300">
  //                         {questionData.coding?.constraints?.map(
  //                             (constraint: string, index: number) => (
  //                                 <li key={index}>• {constraint}</li>
  //                             ),
  //                         )}
  //                     </ul>
  //                 </div>
  //             </div>
  //         </div>

  //         {/* RIGHT PANEL */}
  //         <div className="flex-1 flex flex-col">
  //             {/* TOP HEADER */}

  //             <div className="h-16 border-b border-white/10 bg-[#0d1117] px-6 flex items-center justify-between">
  //                 <h1 className="text-lg font-bold">Coding Workspace</h1>

  //                 <div className="w-[140px]">
  //                     <InterviewTimer
  //                         onTimeUp={() => {
  //                             handleSubmitCode();
  //                         }}
  //                     />
  //                 </div>
  //             </div>

  //             {/* TOOLBAR */}
  //             <CodingToolbar
  //                 language={language}
  //                 setLanguage={setLanguage}
  //                 running={running}
  //                 onRun={handleRunCode}
  //                 onSubmit={handleSubmitCode}
  //             />

  //             {/* EDITOR */}
  //             <div className="flex-1 overflow-hidden">
  //                 <CodeEditor code={code} language={language} onChange={setCode} />
  //             </div>

  //             {/* CONSOLE */}
  //             <div className="h-[220px] border-t border-white/10">
  //                 <ConsolePanel output={output} />
  //             </div>
  //         </div>
  //     </div>
  // );
  return (
    <div className={styles.layoutWrapper}>
      {/* MASTER CODESPACE GRID */}
      <div className={styles.workspaceGrid}>
        {/* LEFT PANEL: PROBLEM INSTRUCTIONS */}
        <div className={styles.leftProblemPanel}>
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
                    <div key={index} className={styles.exampleCard}>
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
        <div className={styles.rightEditorPanel}>
          {/* SECURE HEADER RUNTIME STATUS */}
          <div className={styles.header}>
            <h2 className="text-sm sm:text-base font-bold tracking-wide text-slate-200">
              Interactive Dev Terminal
            </h2>
            <div className="w-[120px] sm:w-[140px]">
              <InterviewTimer onTimeUp={handleSubmitCode} />
            </div>
          </div>

          {/* ENVIRONMENT TOOLBAR */}
          <CodingToolbar
            language={language}
            setLanguage={setLanguage}
            running={running}
            onRun={handleRunCode}
            onSubmit={handleSubmitCode}
          />

          {/* MONACO CODE EDITOR LAYER */}
          <div className="flex-1 overflow-hidden relative min-h-[300px] md:min-h-0 bg-[#1e1e1e]">
            <CodeEditor code={code} language={language} onChange={setCode} />
          </div>

          {/* VIRTUAL TERMINAL OUTPUT PANEL */}
          <div className={styles.consoleWrapper}>
            <ConsolePanel output={output} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodingWorkspace;
