const Interview = require("../models/Interview");

const Question = require("../models/Question");

const Answer = require("../models/Answer");

const asyncHandler = require("../utils/asyncHandler");

// ---------------- SUBMIT ANSWERS ----------------

const submitAnswers = asyncHandler(async (req, res) => {
  const { interviewId, answers } = req.body;

  // ---------------- VALIDATION ----------------

  if (!interviewId || !answers || !answers.length) {
    return res.status(400);

    throw new Error("Interview ID and answers are required");
  }

  // ---------------- FIND INTERVIEW ----------------

  const interview = await Interview.findById(interviewId);

  if (!interview) {
    return res.status(404);

    throw new Error("Interview Not Found");
  }

  // ---------------- SECURITY CHECK ----------------

  if (interview.user.toString() !== req.user._id.toString()) {
    return res.status(401);

    throw new Error("Not Authorized");
  }

  // ---------------- SAVE ANSWERS ----------------

  const savedAnswers = [];

  for (const item of answers) {
    // validate question exists
    const question = await Question.findById(item.questionId);

    if (!question) continue;

    const savedAnswer = await Answer.create({
      interview: interviewId,

      question: item.questionId,

      answer: item.answer,
    });

    savedAnswers.push(savedAnswer);
  }

  // ---------------- RESPONSE ----------------

  res.status(201).json({
    message: "Answers submitted successfully",

    answers: savedAnswers,
  });
});

module.exports = {
  submitAnswers,
};
