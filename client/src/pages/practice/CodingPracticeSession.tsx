import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CodeEditor from "@monaco-editor/react";
import { runcode } from "../../services/codeExecutionService";
import { showErrorToast } from "../../utils/toast";
import { evaluateCodingQuestion } from "../../services/practiceCodingService";
import { CodingPracticeSessionStyles } from "../../styles/CodingPracticeSessionStyles";
import { LANGUAGE_MAP } from "../../constants/languages";

type TestCase = {
    input: string;
    output: string;
};

type CodingQuestion = {
    question: string;
    starterCode: string;
    functionName: string;
    language: string;
    difficulty: string;
    examples: TestCase[];
    testCases: TestCase[];
};

const CodingPracticeSession = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const question = location.state as CodingQuestion;

    const [code, setCode] = useState(question?.starterCode || "");
    const [output, setOutput] = useState("");
    const [running, setRunning] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const languageId = LANGUAGE_MAP[question.language] || 63;

    // Guard Clause view for invalid state routers
    if (!question) {
        return (
            <div className={CodingPracticeSessionStyles.fallbackContainer}>
                <div className="text-center">
                    <p className="text-slate-400 mb-5 font-medium">No active coding session found.</p>
                    <button onClick={() => navigate("/practice")} className={CodingPracticeSessionStyles.fallbackButton}>
                        Return to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    const handleRun = async () => {
        try {
            setRunning(true);
            const result = await runcode({
                source_code: code,
                language_id: languageId,
                stdin: "",
            });

            setOutput(result.stdout || result.stderr || result.compile_output || "No output returned.");
        } catch (error) {
            console.error(error);
            showErrorToast("Code execution failed");
        } finally {
            setRunning(false);
        }
    };

    const handleSubmit = async () => {
        try {
            setSubmitting(true);

            const result = await evaluateCodingQuestion({
                code,
                languageId,
                functionName: question.functionName,
                testCases: question.testCases || [],
            });

            console.log("Evaluation Result:", result);

            navigate("/practice/coding-result", {
                state: {
                    question,
                    code,
                    output,
                    passed: result.passed,
                    total: result.total,
                    score: result.score,
                    results: result.results,
                },
            });

        } catch (error) {
            console.error(error);
            showErrorToast("Failed to evaluate solution");
        } finally {
            setSubmitting(false);
        }
    };

    const editorLanguageMap: Record<string, string> = {
        JavaScript: "javascript",
        TypeScript: "typescript",
        Python: "python",
        Java: "java",
        Cpp: "cpp",
        C: "c",
    };

    return (
        <div className={CodingPracticeSessionStyles.container}>
            <div className={CodingPracticeSessionStyles.wrapper}>

                {/* Workspace Dynamic Header */}
                <div className={CodingPracticeSessionStyles.headerRow}>
                    <div>
                        <h1 className={CodingPracticeSessionStyles.headerTitle}>Coding Sandbox</h1>
                        <p className={CodingPracticeSessionStyles.headerSubtitle}>
                            Implement a clean, performant algorithmic function matching the validation parameters.
                        </p>
                    </div>
                    <div className="shrink-0">
                        <span className={`
              ${CodingPracticeSessionStyles.difficultyBadgeBase}
              ${question.difficulty.toLowerCase() === "easy" && CodingPracticeSessionStyles.difficultyEasy}
              ${question.difficulty.toLowerCase() === "medium" && CodingPracticeSessionStyles.difficultyMedium}
              ${question.difficulty.toLowerCase() === "hard" && CodingPracticeSessionStyles.difficultyHard}
            `}>
                            {question.difficulty} Matrix
                        </span>
                    </div>
                </div>

                {/* Master Coding Workspace Grid Split */}
                <div className={CodingPracticeSessionStyles.workspaceGrid}>

                    {/* Left Column Panel: Instructions & Edge Assertions */}
                    <div className={CodingPracticeSessionStyles.panelCard}>
                        <h2 className={CodingPracticeSessionStyles.panelHeading}>Problem Blueprint</h2>
                        <div className={CodingPracticeSessionStyles.questionContainer}>
                            <p className={CodingPracticeSessionStyles.questionText}>{question.question}</p>
                        </div>

                        {question.examples?.length > 0 && (
                            <div className="mt-6 pt-5 border-t border-white/[0.04] w-full">
                                <h3 className={CodingPracticeSessionStyles.subHeading}>Validation Assertions</h3>
                                <div className={CodingPracticeSessionStyles.examplesStack}>
                                    {question.examples.map((example, index) => (
                                        <div key={index} className={CodingPracticeSessionStyles.examplePill}>
                                            <div className={CodingPracticeSessionStyles.exampleInputRow}>
                                                <span className="text-slate-500 font-bold text-xs uppercase tracking-wider mr-2">Input:</span>
                                                <code className="text-slate-300 font-mono text-xs break-all">{example.input}</code>
                                            </div>
                                            <div className={CodingPracticeSessionStyles.exampleOutputRow}>
                                                <span className="text-emerald-600 font-bold text-xs uppercase tracking-wider mr-2">Expect:</span>
                                                <code className="text-emerald-400 font-mono text-xs break-all">{example.output}</code>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column Panel: Live Interactive IDE Textarea & Output Terminals */}
                    <div className="flex flex-col gap-4 h-full">

                        {/* Monaco Container with Premium Glowing Boundaries */}
                        <div className={CodingPracticeSessionStyles.editorFrame}>
                            <CodeEditor
                                height="460px"
                                language={editorLanguageMap[question.language] || "javascript"}
                                value={code}
                                onChange={(value) => setCode(value || "")}
                                theme="vs-dark"
                                options={{
                                    fontSize: 14,
                                    minimap: { enabled: false },
                                    scrollbar: { vertical: "visible", horizontal: "auto" },
                                    lineNumbers: "on",
                                    padding: { top: 16, bottom: 16 }
                                }}
                            />
                        </div>

                        {/* Execution Control Action Triggers */}
                        <div className={CodingPracticeSessionStyles.controlsRow}>
                            <button
                                onClick={handleRun}
                                disabled={running || submitting}
                                className={CodingPracticeSessionStyles.runButton}
                            >
                                {running ? "Executing Compiler..." : "Run Test Profile"}
                            </button>

                            <button
                                onClick={handleSubmit}
                                disabled={running || submitting}
                                className={CodingPracticeSessionStyles.submitButton}
                            >
                                {submitting ? "Evaluating Logic..." : "Commit Solution"}
                            </button>
                        </div>

                        {/* Standard IO Console Sandbox Terminal Output */}
                        <div className={CodingPracticeSessionStyles.terminalContainer}>
                            <div className={CodingPracticeSessionStyles.terminalHeader}>
                                <span className={CodingPracticeSessionStyles.terminalIndicatorCircle} />
                                Stdout Debug Consolidation
                            </div>
                            <div className={CodingPracticeSessionStyles.terminalTerminalScreen}>
                                <pre className={CodingPracticeSessionStyles.terminalPreformattedText}>{output || "Terminal ready. Awaiting operational input flag execution loop..."}</pre>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};


export default CodingPracticeSession;