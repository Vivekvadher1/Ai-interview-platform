const Question = require("../models/Question");
const Interview = require("../models/Interview");
const asyncHandler = require("../utils/asyncHandler");
const { generateQuestions } = require("../services/aiService");

// ------------------- Get / Generate Interview Questions On-The-Fly ------------------
const getInterviewQuestions = asyncHandler(async (req, res) => {
  const { interviewId } = req.params;

  // 1. FIND INTERVIEW
  const interview = await Interview.findById(interviewId);
  if (!interview) {
    res.status(404);
    throw new Error("Interview not found");
  }

  // 2. AUTHORIZATION
  if (interview.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error("Not authorized");
  }

  // 3. CHECK FOR EXISTING QUESTIONS
  let questions = await Question.find({ interview: interviewId }).sort({
    order: 1,
  });

  // 4. GENERATION CONDITIONAL BLOCK
  if (!questions || questions.length === 0) {
    try {
      const generatedQuestions = await generateQuestions({
        role: interview.role,
        experience: interview.experience,
        difficulty: interview.difficulty,
        technologies: interview.technologies,
        questionCount: interview.questionCount,
      });
      // ================= DEBUG LOGS =================

      console.log("\n");
      console.log("========================================");
      console.log("🚀 INTERVIEW GENERATION STARTED");
      console.log("========================================");

      console.log("📋 Interview Config:");
      console.table({
        interviewId,
        role: interview.role,
        experience: interview.experience,
        difficulty: interview.difficulty,
        technologies: interview.technologies.join(", "),
        questionCount: interview.questionCount,
      });

      console.log("\n🤖 AI Generation Result:");
      console.log(
        `Total Questions Generated: ${generatedQuestions.length}`
      );

      // Count question types
      const technicalCount = generatedQuestions.filter(
        (q) => q.type?.toLowerCase() === "technical"
      ).length;

      const codingCount = generatedQuestions.filter(
        (q) => q.type?.toLowerCase() === "coding"
      ).length;

      const behavioralCount = generatedQuestions.filter(
        (q) => q.type?.toLowerCase() === "behavioral"
      ).length;

      console.log("\n📊 Distribution:");

      console.table({
        Technical: technicalCount,
        Coding: codingCount,
        Behavioral: behavioralCount,
        Total: generatedQuestions.length,
      });

      console.log("\n📝 Questions:");

      generatedQuestions.forEach((q, index) => {
        console.log(
          `${index + 1}. [${q.type}] ${q.question}`
        );
      });

      console.log("========================================");
      console.log("✅ AI GENERATION COMPLETED");
      console.log("========================================");
      console.log("\n");

      // Save generated questions into the database
      questions = await Promise.all(


        generatedQuestions.map(async (item, index) => {
          return await Question.create({
            interview: interviewId,
            question: item.question,
            type:
              item.type?.charAt(0).toUpperCase() +
              item.type?.slice(1).toLowerCase() || "Technical",
            difficulty:
              item.difficulty?.charAt(0).toUpperCase() +
              item.difficulty?.slice(1).toLowerCase() || "Medium",
            technologies: item.technologies || [],
            hints: item.hints || [],
            expectedAnswer: item.expectedAnswer || "",
            coding: item.coding || {},
            order: index + 1,
          });
        }),
      );
      console.log("\n💾 DATABASE SAVE RESULT");

      console.table({
        savedQuestions: questions.length,
        interviewId,
      });

      questions.forEach((q) => {
        console.log(
          `#${q.order} | ${q.type} | ${q.difficulty}`
        );
      });

      console.log("✅ Questions saved successfully\n");


    } catch (aiError) {
      res.status(500);
      throw new Error("Failed to dynamically generate interview criteria.");
    }
  } else {
    console.log(
      "♻️ Skipping AI Generation: Serving existing questions from DB cache.",
    );
  }

  res.status(200).json(questions);
});

// ---------------------- Regenerate Interview Question (Optional Manual Trigger) -------------------
const generateInterviewQuestions = asyncHandler(async (req, res) => {
  const { interviewId } = req.body;

  if (!interviewId) {
    res.status(400);
    throw new Error("Interview ID is required");
  }

  const interview = await Interview.findById(interviewId);
  if (!interview) {
    res.status(404);
    throw new Error("Interview not found");
  }

  if (interview.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error("Not authorized");
  }

  // Clear old ones out completely to force a hard rewrite
  await Question.deleteMany({ interview: interviewId });

  const generatedQuestions = await generateQuestions({
    role: interview.role,
    experience: interview.experience,
    difficulty: interview.difficulty,
    technologies: interview.technologies,
    questionCount: interview.questionCount,
  });

  const savedQuestions = await Promise.all(
    generatedQuestions.map(async (item, index) => {
      return await Question.create({
        interview: interviewId,
        question: item.question,
        type:
          item.type?.charAt(0).toUpperCase() +
          item.type?.slice(1).toLowerCase() || "Technical",
        difficulty:
          item.difficulty?.charAt(0).toUpperCase() +
          item.difficulty?.slice(1).toLowerCase() || "Medium",
        technologies: item.technologies || [],
        hints: item.hints || [],
        expectedAnswer: item.expectedAnswer || "",
        coding: item.coding || {},
        order: index + 1,
      });
    }),
  );

  res.status(200).json(savedQuestions);
});

module.exports = {
  generateInterviewQuestions,
  getInterviewQuestions,
};