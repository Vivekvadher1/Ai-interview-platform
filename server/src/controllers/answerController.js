const Interview = require("../models/Interview");

const Question = require("../models/Question");

const Answer = require("../models/Answer");

const asyncHandler = require("../utils/asyncHandler");

const { evaluateAnswer } = require("../services/evaluationService");

// ---------------- Submit Interview Answers ----------------

const submitAnswers = asyncHandler(async (req, res) => {
  const { interviewId, answers } = req.body;

  // ---------------- VALIDATION ----------------

  if (!interviewId || !answers || !answers.length) {
    res.status(400);

    throw new Error("Interview ID and answers are required");
  }

  // ---------------- FIND INTERVIEW ----------------

  const interview = await Interview.findById(interviewId);

  if (!interview) {
    res.status(404);

    throw new Error("Interview Not Found");
  }

  // ---------------- Authorization ----------------

  if (interview.user.toString() !== req.user._id.toString()) {
    res.status(401);

    throw new Error("Not Authorized");
  }

  // ---------- Remove Old Answer ----------

await Answer.deleteMany({
  interview: interviewId,
});

  // ---------------- SAVE ANSWERS ----------------

  const savedAnswers = [];

  for (const item of answers) {
    // ---------- FIND QUESTION ----------

    const question = await Question.findById(item.questionId);

    if (!question) {
      throw new Error(
        "Question not found"
      )
    }

    // ---------- AI EVALUATION ----------

    const evaluation = await evaluateAnswer({
      question: question.question,

      answer: item.answer,
    });

    // ---------- SAVE ANSWER ----------

    const savedAnswer = await Answer.create({
      interview: interviewId,

      question: item.questionId,

      answer: item.answer,

      score: evaluation.score,

      feedback: evaluation.feedback,
    });

    savedAnswers.push(savedAnswer);
  }

  // ---------------- RESPONSE ----------------

  res.status(201).json({
    message: "Answers submitted successfully",

    answers: savedAnswers,
  });
});

// ------------------- Get Interview Results ------------

const getInterviewResults = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // -------------- Find Answer ----------------

  const answers = await Answer.find({
    interview: id,
  }).populate("question", "question type");

  // ---------- Remove Broken Answers ----------
  const validAnswers = answers.filter(
    (item) => item.question
  )

  if (!validAnswers.length) {
    res.status(404);

    throw new Error("No interview results found");
  }

  // -------------- Calculate total score ------------

  const totalScore = validAnswers.reduce((acc, item) =>
    acc + item.score, 0
  );

  const averageScore = totalScore / validAnswers.length;

  res.json({
    totalQuestions: validAnswers.length,

    totalScore,

    averageScore: Number(averageScore.toFixed(1)),

    answers: validAnswers,
  });
});

module.exports = {
  submitAnswers,
  getInterviewResults,
};
