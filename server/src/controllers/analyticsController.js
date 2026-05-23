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

  const interviewIds = interviews.map(
    (item) => item._id
  );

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

  const totalScore = answers.reduce(
    (acc, item) => acc + item.score,
    0
  );

  const averageScore =
    totalQuestions > 0
      ? totalScore / totalQuestions
      : 0;

  // ---------- BEST SCORE ----------

  const bestScore =
    answers.length > 0
      ? Math.max(
          ...answers.map((item) => item.score)
        )
      : 0;

  // ---------- RESPONSE ----------

  res.json({
    totalInterviews,

    totalQuestions,

    averageScore: Number(
      averageScore.toFixed(1)
    ),

    bestScore,
  });
});

module.exports = {
  getAnalyticsOverview,
};