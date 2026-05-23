const Interview = require("../models/Interview");

const Answer = require("../models/Answer");

const asyncHandler = require("../utils/asyncHandler");

// ---------------- GET ANALYTICS OVERVIEW ----------------

const getAnalyticsOverview = asyncHandler(async (req, res) => {
    // ---------- FIND USER INTERVIEWS ----------

    const interviews = await Interview.find({
        user: req.user._id,
    });

    // ---------- INTERVIEW IDS ----------

    const interviewIds = interviews.map((item) => item._id);

    // ---------- FIND ANSWERS ----------

    const answers = await Answer.find({
        interview: {
            $in: interviewIds,
        },
    });

    // ---------- TOTALS ----------

    const totalInterviews = interviews.length;

    const totalQuestions = answers.length;

    // ---------- SCORE CALCULATION ----------

    const totalScore = answers.reduce((acc, item) => acc + item.score, 0);

    const averageScore = totalQuestions > 0 ? totalScore / totalQuestions : 0;

    // ---------- BEST SCORE ----------

    const bestScore =
        answers.length > 0 ? Math.max(...answers.map((item) => item.score)) : 0;

    // ---------- RESPONSE ----------

    res.json({
        totalInterviews,

        totalQuestions,

        averageScore: Number(averageScore.toFixed(1)),

        bestScore,
    });
});

// ---------------- PERFORMANCE CHART ----------------

const getPerformanceChart = asyncHandler(async (req, res) => {
    // ---------- USER INTERVIEWS ----------

    const interviews = await Interview.find({
        user: req.user._id,
    }).sort({
        createdAt: 1,
    });

    // ---------- BUILD CHART DATA ----------

    const chartData = [];

    for (const interview of interviews) {
        // ---------- ANSWERS ----------

        const answers = await Answer.find({
            interview: interview._id,
        });

        // ---------- TOTAL SCORE ----------

        const totalScore = answers.reduce((acc, item) => acc + item.score, 0);

        // ---------- AVERAGE ----------

        const averageScore = answers.length > 0 ? totalScore / answers.length : 0;

        chartData.push({
            role: interview.role,

            date: interview.createdAt.toISOString().split("T")[0],

            score: Number(averageScore.toFixed(1)),
        });
    }

    res.json(chartData);
});

module.exports = {
    getAnalyticsOverview,
    getPerformanceChart
};
