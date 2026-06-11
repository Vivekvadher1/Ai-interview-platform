const { evaluateAnswer } = require("../services/evaluationService");
const {
    generatePracticeQuestionAI,
    generateCodingPracticeQuestionAI,
} = require("../services/practiceService");
const { executeCode } = require("../services/codeExecutionService");
const asyncHandler = require("../utils/asyncHandler");
const CodingSubmission = require("../models/CodingSubmission");

// -------------------- Practice Question Generation ------------------------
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

// ----------------- Evaluate Practice Answer -------------------------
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

// ---------------------- Coding Question Generation ----------------------------------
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

    if (!question.hiddenTestCases && question.testCases) {
        question.hiddenTestCases = question.testCases;
    }

    if (!question.hiddenTestCases) {
        question.hiddenTestCases = [];
    }

    res.json(question);
});

// ------------------------- Evaluate Coding Answer -----------------------------
const evaluateCodingPractice = asyncHandler(async (req, res) => {
    const {
        question,
        language,
        code,
        languageId,
        hiddenTestCases,
        functionName,
    } = req.body;

    let passed = 0;
    const results = [];
    // const testCases = hiddenTestCases || [];

    console.log("HIDDEN TEST CASES:");
    console.dir(hiddenTestCases, { depth: null });

    for (const testCase of hiddenTestCases) {
        let wrappedCode = "";
        if (language === "Python") {
            wrappedCode = `${code}
result = ${functionName}(${testCase.input})
print(result)`;
        } else {
            wrappedCode = `${code} const result = ${functionName}(${testCase.input});
            console.log(result);`;
        }

        // ----- test
        console.log("CURRENT TEST CASE:");
        console.dir(testCase, { depth: null });

        console.log("OUTPUT TYPE:");
        console.log(typeof testCase.output);

        const execution = await executeCode({
            source_code: wrappedCode,
            language_id: languageId,
            stdin: "",
        });

        console.log("WRAPPED CODE:");
        console.log(wrappedCode);

        console.log("EXECUTION:");
        console.dir(execution, { depth: null });

        const actual = String(execution.stdout?.trim() || "").trim();

        const expected = String(testCase.output).trim();

        console.log("EXPECTED:", expected);
        console.log("ACTUAL:", actual);

        const normalize = (value) => String(value).trim().toLowerCase();

        const success = normalize(actual) === normalize(expected);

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

    const total = hiddenTestCases.length;

    const score = total > 0 ? Math.round((passed / total) * 10) : 0;

    let verdict = "Wrong Answer";

    if (passed === total) {
        verdict = "Accepted";
    } else if (passed > 0) {
        verdict = "Partially Accepted";
    }

    console.log("REQ USER:");
    console.dir(req.user, { depth: null });

    await CodingSubmission.create({
        user: req.user._id,
        question,
        language,
        code,
        score,
        passed,
        total,
        verdict,
        results,
    });

    res.json({
        passed,
        total,
        score,
        results,
    });
});

// --------------------------- Coding History ----------------------
const getcodingHistory = asyncHandler(async (req, res) => {
    const submission = await CodingSubmission.find({
        user: req.user._id,
    })
        .sort({ createdAt: -1 })
        .select("question language score passed total verdict createdAt");

    res.json({
        success: true,
        submission,
    });
});

// -------------------------- Get Submission --------------------
const getCodingSubmissionById = asyncHandler(async (req, res) => {
    const submission = await CodingSubmission.findOne({
        _id: req.params.id,
        user: req.user._id,
    });

    if (!submission) {
        res.status(404);
        throw new Error("Submission not found");
    }
    res.json({
        success: true,
        submission
    });
});

// ---------------- Coding Analytics ----------------

// const getCodingAnalytics = asyncHandler(async (req, res) => {
//     const submissions = await CodingSubmission.find({
//         user: req.user._id,
//     });

//     const totalSubmissions = submissions.length;

//     const acceptedCount = submissions.filter(
//         (s) => s.verdict === "Accepted"
//     ).length;

//     const averageScore =
//         totalSubmissions > 0
//             ? (
//                   submissions.reduce(
//                       (sum, item) => sum + item.score,
//                       0
//                   ) / totalSubmissions
//               ).toFixed(1)
//             : 0;

//     const acceptanceRate =
//         totalSubmissions > 0
//             ? Math.round(
//                   (acceptedCount / totalSubmissions) *
//                       100
//               )
//             : 0;

//     const languageCount = {};

//     submissions.forEach((item) => {
//         languageCount[item.language] =
//             (languageCount[item.language] || 0) + 1;
//     });

//     let favoriteLanguage = "N/A";
//     let max = 0;

//     for (const lang in languageCount) {
//         if (languageCount[lang] > max) {
//             max = languageCount[lang];
//             favoriteLanguage = lang;
//         }
//     }

//     res.json({
//         totalSubmissions,
//         acceptedCount,
//         acceptanceRate,
//         averageScore,
//         favoriteLanguage,
//     });
// });

module.exports = {
    generatePracticeQuestion,
    evaluatePracticeAnswer,
    generateCodingPracticeQuestion,
    evaluateCodingPractice,
    getcodingHistory,
    getCodingSubmissionById,
};
