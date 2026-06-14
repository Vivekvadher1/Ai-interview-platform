const { evaluateAnswer } = require("../services/evaluationService");
const { executeCode } = require("../services/codeExecutionService");
const {
    generatePracticeQuestionAI,
    generateCodingPracticeQuestionAI,
} = require("../services/practiceService");
const CodingSubmission = require("../models/CodingSubmission");
const asyncHandler = require("../utils/asyncHandler");
const { buildWrappedCode } = require("../utils/codeWrapper");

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
        const wrappedCode = buildWrappedCode(
            language,
            code,
            functionName,
            testCase.input,
        )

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

        const expected = String(testCase.output).trim();

        if (execution.compile_output) {
            results.push({
                input: testCase.input,
                expected,
                actual: execution.compile_output,
                passed: false,
                errorType: "Compilation Error",
            });

            continue;
        }

        if (execution.stderr) {
            results.push({
                input: testCase.input,
                expected,
                actual: execution.stderr,
                passed: false,
                errorType: "Runtime Error",
            });

            continue;
        }

        const actual = String(execution.stdout?.trim() || "").trim();

        const normalize = (value) => String(value).trim().toLowerCase();

        const success = normalize(actual) === normalize(expected);

        console.log("EXPECTED:", expected);
        console.log("ACTUAL:", actual);
        console.log("SUCCESS:", success);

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

    const hasCompilationError = results.some(
        (r) => r.errorType === "Compilation Error"
    );

    const hasRuntimeError = results.some(
        (r) => r.errorType === "Runtime Error"
    );

    let score = total > 0 ? Math.round((passed / total) * 10) : 0;

    if (hasCompilationError || hasRuntimeError) {
        score = 0;
    }

    let verdict = "Wrong Answer";

    if (hasCompilationError) {
        verdict = "Compilation Error";
    }
    else if (hasRuntimeError) {
        verdict = "Runtime Error";
    }
    else if (passed === total) {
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

    console.log("FINAL RESULT:");
    console.log({
        passed,
        total,
        score,
        verdict,
    });

    res.json({
        passed,
        total,
        score,
        verdict,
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

const getCodingAnalytics = asyncHandler(async (req, res) => {
    const submissions = await CodingSubmission.find({
        user: req.user._id,
    });

    const totalSubmissions = submissions.length;

    const acceptedCount = submissions.filter(
        (s) => s.verdict === "Accepted"
    ).length;

    const notAcceptedCount =
        totalSubmissions - acceptedCount;

    const averageScore =
        totalSubmissions > 0
            ? Number(
                (
                    submissions.reduce(
                        (sum, item) => sum + item.score,
                        0
                    ) / totalSubmissions
                ).toFixed(1)
            )
            : 0;

    const acceptanceRate =
        totalSubmissions > 0
            ? Math.round(
                (acceptedCount / totalSubmissions) * 100
            )
            : 0;

    // Language Distribution
    const languageDistribution = {};

    submissions.forEach((item) => {
        languageDistribution[item.language] =
            (languageDistribution[item.language] || 0) + 1;
    });

    // Favorite Language
    let favoriteLanguage = "N/A";
    let maxCount = 0;

    Object.entries(languageDistribution).forEach(
        ([lang, count]) => {
            if (count > maxCount) {
                maxCount = count;
                favoriteLanguage = lang;
            }
        }
    );

    // Verdict Distribution
    const verdictDistribution = {};

    submissions.forEach((item) => {
        verdictDistribution[item.verdict] =
            (verdictDistribution[item.verdict] || 0) + 1;
    });

    // Score Trend
    const scoreTrend = submissions
        .sort(
            (a, b) =>
                new Date(a.createdAt) -
                new Date(b.createdAt)
        )
        .map((item) => ({
            date: item.createdAt,
            score: item.score,
        }));

    // Recent Submission
    const recentSubmissions = submissions
        .sort(
            (a, b) =>
                new Date(b.createdAt) -
                new Date(a.createdAt)
        )
        .map((item) => ({
            _id: item._id,
            language: item.language,
            question: item.question,
            score: item.score,
            verdict: item.verdict,
            createdAt: item.createdAt,
        }));

    res.status(200).json({
        totalSubmissions,
        acceptedCount,
        notAcceptedCount,
        acceptanceRate,
        averageScore,
        favoriteLanguage,
        languageDistribution,
        verdictDistribution,
        scoreTrend,
        recentSubmissions
    });
});

module.exports = {
    generatePracticeQuestion,
    evaluatePracticeAnswer,
    generateCodingPracticeQuestion,
    evaluateCodingPractice,
    getcodingHistory,
    getCodingSubmissionById,
    getCodingAnalytics,
};
