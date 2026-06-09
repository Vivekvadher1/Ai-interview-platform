const { evaluateAnswer } = require("../services/evaluationService");
const {
    generatePracticeQuestionAI,
    generateCodingPracticeQuestionAI,
} = require("../services/practiceService");
const { executeCode } = require("../services/codeExecutionService");
const asyncHandler = require("../utils/asyncHandler");

const generatePracticeQuestion = asyncHandler(async (req, res) => {
    const { skill, difficulty } = req.body;

    if (!skill || !difficulty) {
        res.status(400);
        throw new Error(" Skill and Difficulty are required");
    }

    const result = await generatePracticeQuestionAI({
        skill,
        difficulty,
    });

    res.json({
        success: true,
        question: result.question,
    });
});

const evaluatePracticeAnswer = asyncHandler(async (req, res) => {
    const { question, answer } = req.body;

    if (!question || !answer) {
        res.status(400);
        throw new Error(" Question and Answer are required");
    }

    const evaluation = await evaluateAnswer({
        question,
        answer,
    });

    res.json({
        success: true,
        evaluation,
    });
});

const generateCodingPracticeQuestion = asyncHandler(async (req, res) => {
    const { skill, difficulty, language } = req.body;

    if (!skill || !difficulty || !language) {
        res.status(400);
        throw new Error("Skill and difficulty are required");
    }

    const question = await generateCodingPracticeQuestionAI({
        skill,
        difficulty,
        language,
    });
    console.dir(question, { depth: null }); // test
    res.json(question);
});

const evaluateCodingPractice = asyncHandler(async (req, res) => {

    try {

        console.log("EVALUATE ROUTE HIT");
        console.log("REQUEST BODY:");
        console.dir(req.body, { depth: null });

        const { code, languageId, testCases, functionName } = req.body;

        let passed = 0;
        const results = [];

        for (const testCase of testCases) {

            const wrappedCode = `${code} 
        const result = ${functionName}(${testCase.input});
        console.log(result);`;

            console.log("Wrapped Code:");
            console.log(wrappedCode);

            const execution = await executeCode({
                source_code: wrappedCode,
                language_id: languageId,
                stdin: "",
            });

            const actual =
                execution.stdout?.trim() || "";

            const expected =
                testCase.output.trim();

            console.log("Execution Result:");
            console.dir(execution, { depth: null });

            console.log("Expected:", expected);
            console.log("Actual:", actual);

            const success = actual === expected;

            if (success) {
                passed++;
            }


            results.push({
                input: testCase.input,
                expected,
                actual,
                passed: success,
            });
        }

        const total = testCases.length;

        const score =
            total > 0
                ? Math.round((passed / total) * 10)
                : 0;

        res.json({
            passed,
            total,
            score,
            results
        });
    } catch (error) {
        console.error("CODING EVALUATION ERROR:");
        console.error(error);
        throw new Error("Evalution Fail")
    }
});

module.exports = {
    generatePracticeQuestion,
    evaluatePracticeAnswer,
    generateCodingPracticeQuestion,
    evaluateCodingPractice,
};
