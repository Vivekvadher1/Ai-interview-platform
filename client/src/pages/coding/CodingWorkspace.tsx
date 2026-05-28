import { useEffect, useState } from "react";

import {  useNavigate, useParams } from "react-router-dom";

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

const CodingWorkspace = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    //const location = useLocation();

    const [questionData, setQuestionData] = useState<CodingQuestion | null>(null);
    const [language, setLanguage] = useState("javascript");
    const [code, setCode] = useState("");
    const [output, setOutput] = useState("");
    const [running, setRunning] = useState(false);
    const [stdin] = useState("");

    // Retrieve routing and execution parameters from current location search parameters
    //const queryParams = new URLSearchParams(location.search);
    //const targetInterviewId = queryParams.get("interviewId");
   // const fallbackIndex = parseInt(queryParams.get("index") || "0", 10);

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

    // const handleSubmitCode = async () => {
    //     try {
    //         if (!id || !questionData) return;

    //         const sessionInterviewId = targetInterviewId || questionData.interview;

    //         await submitCodingAnswer({
    //             interviewId: sessionInterviewId,
    //             questionId: questionData._id,
    //             code,
    //             language,
    //             output,
    //         });

    //         showInfoToast("Code Submited successfully 🚀");


    //         // Advance the session storage index past this question before navigating back
    //         const nextIndex = fallbackIndex + 1;
    //         sessionStorage.setItem("currentQuestionIndex", nextIndex.toString());

    //         // Save a placeholder response to answers array for the coding type to keep things aligned
    //         const savedAnswersStr = sessionStorage.getItem("interviewAnswers");
    //         if (savedAnswersStr) {
    //             const structuralAnswers = JSON.parse(savedAnswersStr);
    //             structuralAnswers[fallbackIndex] = "Coding Solution Submitted";
    //             sessionStorage.setItem(
    //                 "interviewAnswers",
    //                 JSON.stringify(structuralAnswers),
    //             );
    //         }

    //         //   navigate(`/interview/session/${questionData.interview}`);

    //         const currentIndex =
    //             Number(
    //                 sessionStorage.getItem(
    //                     "currentQuestionIndex"
    //                 )
    //             ) || 0;

    //         // Move to next question
    //         sessionStorage.setItem(
    //             "currentQuestionIndex",
    //             String(currentIndex + 1)
    //         );

    //         navigate(
    //             `/interview/session/${questionData.interview}`
    //         );
    //     } catch (error) {
    //         console.log(error);
    //     }
    // };
    // -------------- Submit Code ---------------

const handleSubmitCode = async () => {
    try {

        if (!id || !questionData) return;

        await submitCodingAnswer({
            interviewId: questionData.interview,

            questionId: questionData._id,

            code,

            language,

            output,
        });

        // ---------------- GET CURRENT INDEX ----------------

        const savedIndex =
            sessionStorage.getItem(
                "currentQuestionIndex"
            );

        // ---------------- MOVE TO NEXT QUESTION ----------------

        const nextIndex =
            savedIndex
                ? Number(savedIndex) + 1
                : 1;

        sessionStorage.setItem(
            "currentQuestionIndex",
            nextIndex.toString()
        );

        showInfoToast(
            "Code Submitted Successfully 🚀"
        );

        // ---------------- GO BACK TO INTERVIEW ----------------

        navigate(
            `/interview/session/${questionData.interview}`
        );

    } catch (error) {

        console.log(error);
    }
};

    // ---------------- LOADING ----------------

    if (!questionData) {
        return (
            <div className="h-screen bg-[#040815] flex items-center justify-center text-slate-400">
                Loading coding workspace...
            </div>
        );
    }

    return (
        <div className="h-screen bg-[#040815] text-white overflow-hidden flex">
            {/* LEFT PANEL */}
            <div className="w-[38%] border-r border-white/10 bg-[#0b1020] overflow-y-auto">
                <div className="p-6">
                    {/* TITLE */}
                    <h1 className="text-3xl font-black mb-6">{questionData.question}</h1>

                    {/* DESCRIPTION */}
                    <p className="text-slate-300 leading-relaxed">
                        {questionData.expectedAnswer}
                    </p>

                    {/* EXAMPLES */}
                    <div className="mt-8 space-y-4">
                        <h2 className="text-lg font-bold">Examples</h2>

                        {questionData.coding?.examples?.map(
                            (example: codingExample, index: number) => (
                                <div
                                    key={index}
                                    className="bg-black/20 border border-white/10 rounded-xl p-4"
                                >
                                    <p className="text-sm text-slate-300">
                                        <span className="font-bold text-white">Input:</span>{" "}
                                        {example.input}
                                    </p>

                                    <p className="text-sm text-slate-300 mt-2">
                                        <span className="font-bold text-white">Output:</span>{" "}
                                        {example.output}
                                    </p>

                                    <p className="text-sm text-slate-400 mt-2">
                                        {example.explanation}
                                    </p>
                                </div>
                            ),
                        )}
                    </div>

                    {/* CONSTRAINTS */}
                    <div className="mt-8">
                        <h2 className="text-lg font-bold mb-3">Constraints</h2>

                        <ul className="space-y-2 text-sm text-slate-300">
                            {questionData.coding?.constraints?.map(
                                (constraint: string, index: number) => (
                                    <li key={index}>• {constraint}</li>
                                ),
                            )}
                        </ul>
                    </div>
                </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="flex-1 flex flex-col">
                {/* TOP HEADER */}

                <div className="h-16 border-b border-white/10 bg-[#0d1117] px-6 flex items-center justify-between">
                    <h1 className="text-lg font-bold">Coding Workspace</h1>

                    <div className="w-[140px]">
                        <InterviewTimer
                            onTimeUp={() => {
                                handleSubmitCode();
                            }}
                        />
                    </div>
                </div>

                {/* TOOLBAR */}
                <CodingToolbar
                    language={language}
                    setLanguage={setLanguage}
                    running={running}
                    onRun={handleRunCode}
                    onSubmit={handleSubmitCode}
                />

                {/* EDITOR */}
                <div className="flex-1 overflow-hidden">
                    <CodeEditor code={code} language={language} onChange={setCode} />
                </div>

                {/* CONSOLE */}
                <div className="h-[220px] border-t border-white/10">
                    <ConsolePanel output={output} />
                </div>
            </div>
        </div>
    );
};

export default CodingWorkspace;
