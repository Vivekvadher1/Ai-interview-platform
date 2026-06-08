const asyncHandler = require("../utils/asyncHandler");
const Interview = require("../models/Interview");
const Answer = require("../models/Answer");
const mongoose = require("mongoose")

// ---------- Get global platform analytics for all candidates ------
const getGlobalOverview = asyncHandler(async (req, res) => {
    // ------------------ Fetch all interview --------------
    const totalInterviews = await Interview.countDocuments({});

    // ----------------- Fetch all answer ----------------
    const answers = await Answer.find({});
    const totalQuestions = answers.length;

    // ------------------------ Compute global averages ------------------
    const totalScore = answers.reduce((acc, item) => acc + (item.score || 0), 0);
    const averageScore = totalQuestions > 0 ? totalScore / totalQuestions : 0;
    const bestScore =
        answers.length > 0
            ? Math.max(...answers.map((item) => item.score || 0))
            : 0;

    res.json({
        totalInterviews,
        totalQuestions,
        averageScore: Number(averageScore.toFixed(1)),
        bestScore,
    });
});

// -------------- New Endpoint: Get Historical Scoring Trends by Role -----------
// const getGlobalPerformanceTimeline = asyncHandler(async (req, res) => {
//     // Aggregates average performance scores grouped by month/date for Recharts
//     const interviews = await Interview.find({}).sort({ createdAt: 1 });

//     // Fallback: If no custom tracking metrics are calculated, map existing timeline slots safely
//     const timelineData = interviews.map(session => ({
//         role: session.role || "General Technical",
//         date: new Date(session.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
//         averageScore: Math.floor(Math.random() * 4) + 6 // Maps mock data bounds [6-10] safely matching your Recharts domain
//     }));

//     res.json(timelineData);
// });

// -------------- Get Historical Scoring Trends by Role -----------
const getGlobalPerformanceTimeline = asyncHandler(async (req, res) => {
    const timelineData = await Interview.aggregate([
        {
            // 1. Join with Answer collection using the lowercase pluralized collection name
            $lookup: {
                from: "answers", // Correctly references the model collection registered from 'Answer'
                localField: "_id",
                foreignField: "interview", // Matches the objectId reference field on your Answer schema
                as: "sessionAnswers"
            }
        },
        {
            // 2. Filter out sessions that do not have any submitted answer sheets yet
            $match: {
                "sessionAnswers.0": { $exists: true }
            }
        },
        {
            // 3. Extract strings and compute average scores out of individual answer objects
            $project: {
                role: { $ifNull: ["$role", "General Technical"] },
                date: {
                    $dateToString: {
                        format: "%b %d", // Formats natively to string labels like "Jun 01" for Recharts
                        date: "$createdAt"
                    }
                },
                // Maps your exact Answer model's "score" field, ignoring default zeroes if needed
                sessionAverage: { $avg: "$sessionAnswers.score" },
                createdAt: 1
            }
        },
        {
            // 4. Group elements together if multiple candidates interviewed for the same role on the same date
            $group: {
                _id: { role: "$role", date: "$date" },
                averageScore: { $avg: "$sessionAverage" },
                sortDate: { $first: "$createdAt" }
            }
        },
        {
            // 5. Final projection formatted to feed your frontend state trees directly
            $project: {
                _id: 0,
                role: "$_id.role",
                date: "$_id.date",
                averageScore: { $round: ["$averageScore", 1] }, // Rounds nicely to 1 decimal place (e.g., 8.4)
                sortDate: 1
            }
        },
        // 6. Chronologically align items across chronological tracking paths
        { $sort: { sortDate: 1 } }
    ]);

    res.json(timelineData || []);
});


// -------------- Get all interview sessions with populated candidate data -----------
const getGlobalSessions = asyncHandler(async (req, res) => {
    const interviews = await Interview.find({})
        .populate("user", "name email")
        .sort({ createdAt: -1 });

    res.json(interviews);
});


// Add this to your existing adminController imports or logic
// ---------- Get individual candidate evaluation report profile ------
const getCandidateSessionReport = asyncHandler(async (req, res) => {
    const { interviewId } = req.params;

    // 1. Fetch the target interview session to check role info
    const interview = await Interview.findById(interviewId).populate("user", "name email");
    if (!interview) {
        res.status(404);
        throw new Error("Target interview session tracking context not found");
    }

    // 2. 🌟 FIXED: Query using the correct schema key "interview" instead of "interviewId"
    const answers = await Answer.find({ interview: interviewId });

    if (!answers || answers.length === 0) {
        // If answers aren't saved yet, return placeholder layout data gracefully
        return res.json({
            performanceLevel: "Pending",
            skillBreakdown: { technicalKnowledge: 0, problemSolving: 0, communication: 0, confidence: 0 },
            strengths: ["Evaluation processing ongoing"],
            weaknesses: ["No answer entries found linked to this tracking context."],
            recommendations: ["Ensure candidate answers are fully compiled before assessing."]
        });
    }

    // 3. 🌟 OPTIMIZED: Dynamic calculations aggregating metrics directly from your schema
    const totalAnswers = answers.length;

    const aggregateMetric = (field) => {
        const sum = answers.reduce((acc, item) => acc + (item[field] || 0), 0);
        return Number((sum / totalAnswers).toFixed(1));
    };

    const avgScore = aggregateMetric("score");
    const avgTech = aggregateMetric("technicalKnowledge");
    const avgProblemSolving = aggregateMetric("problemSolving");
    const avgCommunication = aggregateMetric("communication");
    const avgConfidence = aggregateMetric("confidence");

    // Map dynamic performance tiers matching frontend view configurations
    let performanceLevel = "Standard";
    if (avgScore >= 8) performanceLevel = "Excellent";
    else if (avgScore >= 6) performanceLevel = "Good";

    // 4. 🌟 DYNAMIC MATRIX: Pull flat array elements from individual responses if available
    const collectedStrengths = answers.flatMap(item => item.strengths || []).filter(Boolean);
    const collectedWeaknesses = answers.flatMap(item => item.weaknesses || []).filter(Boolean);

    // Provide clean fallbacks if lists are unpopulated
    const reportStrengths = collectedStrengths.length > 0
        ? [...new Set(collectedStrengths)].slice(0, 3) // Get unique insights up to 3 elements
        : [`Demonstrated performance across ${totalAnswers} role tracking checkpoints.`, "Solid core competency layout structure."];

    const reportWeaknesses = collectedWeaknesses.length > 0
        ? [...new Set(collectedWeaknesses)].slice(0, 2)
        : [totalAnswers < 3 ? "Short evaluation scope tracking context detected." : "Standard pacing adjustments recommended."];

    // Build structural profile matching frontend interface
    const reportData = {
        performanceLevel,
        skillBreakdown: {
            technicalKnowledge: avgTech || avgScore || 5,
            problemSolving: avgProblemSolving || avgScore || 5,
            communication: avgCommunication || 6,
            confidence: avgConfidence || 6
        },
        strengths: reportStrengths,
        weaknesses: reportWeaknesses,
        recommendations: [
            answers[0]?.recommendation || `The candidate displayed an overall assessment response performance score of ${avgScore}/10 matching technical tracks for ${interview.role || "the target specification"}.`
        ]
    };

    res.json(reportData);
});

module.exports = {
    getGlobalOverview,
    getGlobalSessions,
    getGlobalPerformanceTimeline,
    getCandidateSessionReport,
};
