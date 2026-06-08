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
  const savedAnswers = await Promise.all(
    answers.map(async (item) => {
      const question = await Question.findById(item.questionId);

      if (!question) {
        throw new Error("Question not found");
      }

      // ----------------- AI Evaluation ----------------

      const cleanAnswer = item.answer ? item.answer.trim() : "";

      // const isSkippedOrGarbage =
      //   cleanAnswer.length === 0 ||
      //   cleanAnswer.length <= 2 ||
      //   cleanAnswer.toLowerCase() === "no prompt feedback provided";

      const isSkippedOrGarbage =
        cleanAnswer.length < 20 ||
        [
          "i don't know",
          "idk",
          "no idea",
          "n/a",
          "none",
          "skip",
          "skipped",
          "-"
        ].includes(cleanAnswer.toLowerCase());

      let evaluation;

      if (isSkippedOrGarbage) {
        evaluation = {
          score: 0,
          feedback:
            question.type === "Coding"
              ? "The candidate did not provide a coding solution to the problem."
              : "The candidate did not provide a valid answer to the question.",
          strengths: [],
          weaknesses: ["No response captured."],
          communication: 0,
          technicalKnowledge: 0,
          problemSolving: 0,
          confidence: 0,
          recommendation:
            "Candidate skipped or failed to make a valid attempt on this topic.",
        };
      } else {
        try {
          evaluation = await evaluateAnswer({
            question: question.question,
            answer: item.answer,
          });
        } catch (error) {
          evaluation = {
            score: 0,
            feedback: "AI evaluation failed",
            strengths: [],
            weaknesses: [],
            communication: 0,
            technicalKnowledge: 0,
            problemSolving: 0,
            confidence: 0,
            recommendation: "",
          };
        }
      }
      // ---------------- SAVE ANSWER ----------------
      return await Answer.create({
        interview: interviewId,
        question: item.questionId,
        answer: item.answer,
        score: evaluation.score ?? 0,
        feedback: evaluation.feedback,
        strengths: evaluation.strengths || [],
        weaknesses: evaluation.weaknesses || [],
        communication: evaluation.communication || 0,
        technicalKnowledge: evaluation.technicalKnowledge || 0,
        problemSolving: evaluation.problemSolving || 0,
        confidence: evaluation.confidence || 0,
        recommendation: evaluation.recommendation || "",
      });
    }),
  );

  // ---------------- RESPONSE ----------------
  res.status(201).json({
    message: "Answers submitted successfully",
    answers: savedAnswers,
  });
});

// ------------------- Get Interview Results ------------

const getInterviewResults = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // ---------------- FIND INTERVIEW ----------------
  const interview = await Interview.findById(id);

  if (!interview) {
    res.status(404);
    throw new Error("Interview not found");
  }

  // ---------------- AUTHORIZATION ----------------
  if (interview.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error("Not authorized");
  }

  // -------------- Find Answer ----------------

  const answers = await Answer.find({
    interview: id,
  }).populate("question", "question type");

  // ---------- Remove Broken Answers ----------
  const validAnswers = answers.filter((item) => item.question);

  if (!validAnswers.length) {
    res.status(404);

    throw new Error("No interview results found");
  }

  // -------------- Calculate total score ------------

  const totalScore = validAnswers.reduce((acc, item) => acc + item.score, 0);
  const averageScore = totalScore / validAnswers.length;

  const overallCommunication =
    validAnswers.reduce((acc, item) => acc + item.communication, 0) /
    validAnswers.length;

  const overallTechnicalKnowledge =
    validAnswers.reduce((acc, item) => acc + item.technicalKnowledge, 0) /
    validAnswers.length;

  const overallProblemSolving =
    validAnswers.reduce((acc, item) => acc + item.problemSolving, 0) /
    validAnswers.length;

  const overallConfidence =
    validAnswers.reduce((acc, item) => acc + item.confidence, 0) /
    validAnswers.length;

  const strengths = [
    ...new Set(validAnswers.flatMap((item) => item.strengths || [])),
  ];

  const weaknesses = [
    ...new Set(validAnswers.flatMap((item) => item.weaknesses || [])),
  ];

  const recommendations = validAnswers.map((item) => item.recommendation);

  let performanceLevel = "Needs Improvement";

  if (averageScore >= 8) {
    performanceLevel = "Excellent";
  } else if (averageScore >= 6) {
    performanceLevel = "Good";
  }

  res.json({
    totalQuestions: validAnswers.length,
    totalScore,
    averageScore: Number(averageScore.toFixed(1)),
    performanceLevel,
    strengths,
    weaknesses,
    recommendations,
    skillBreakdown: {
      communication: Number(overallCommunication.toFixed(1)),
      technicalKnowledge: Number(overallTechnicalKnowledge.toFixed(1)),
      problemSolving: Number(overallProblemSolving.toFixed(1)),
      confidence: Number(overallConfidence.toFixed(1)),
    },
    answers: validAnswers,
  });
});

module.exports = {
  submitAnswers,
  getInterviewResults,
};
