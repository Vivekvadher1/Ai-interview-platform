import { useState } from "react";

import CodeEditor from "../../components/coding/CodeEditor";
import ConsolePanel from "../../components/coding/ConsolePanel";
import TestCasePanel from "../../components/coding/TestCasePanel";
import CodingToolbar from "../../components/coding/CodingToolbar";
import { runcode } from "../../services/codeExecutionService";

const starterCode = `function twoSum(nums, target) {
  return [0, 1];
}

console.log(twoSum([2,7,11,15], 9));
`;

const CodingWorkspace = () => {
    const [language, setLanguage] = useState("javascript");

    const [code, setCode] = useState(starterCode);

    const [output, setOutput] = useState("");

    const [running, setRunning] = useState(false);

    const [stdin] = useState("");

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

    const handleRunCode = async () => {
        try {
            setRunning(true);

            setOutput("Running code...");

            const result = await runcode({
                source_code: code,
                language_id: getLanguageId(language),
                stdin,
            });

            console.log("Judge0 Result:", result);

            // SUCCESS
            if (result.stdout !== null && result.stdout !== undefined) {
                setOutput(result.stdout || "Code executed successfully.");
            }

            // COMPILATION ERROR
            else if (result.compile_output) {
                setOutput(result.compile_output);
            }

            // RUNTIME ERROR
            else if (result.stderr) {
                setOutput(result.stderr);
            }

            // STATUS MESSAGE
            else if (result.status?.description) {
                setOutput(result.status.description);
            }

            // FULL FALLBACK
            else {
                setOutput(JSON.stringify(result, null, 2));
            }
        } catch (error) {
            console.log(error);

            setOutput("Failed to execute code");
        } finally {
            setRunning(false);
        }
    };

    return (
        <div className="h-screen bg-[#040815] text-white overflow-hidden flex">
            {/* LEFT PANEL */}
            <div className="w-[38%] border-r border-white/10 bg-[#0b1020] overflow-y-auto">
                <div className="p-6">
                    <h1 className="text-3xl font-black mb-6">Two Sum</h1>

                    <p className="text-slate-300 leading-relaxed">
                        Given an array of integers nums and an integer target, return
                        indices of the two numbers such that they add up to target.
                    </p>

                    <div className="mt-8">
                        <TestCasePanel />
                    </div>
                </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="flex-1 flex flex-col">
                <CodingToolbar
                    language={language}
                    setLanguage={setLanguage}
                    running={running}
                    onRun={handleRunCode}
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
