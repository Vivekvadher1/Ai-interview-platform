const Question = require("../models/Question");
const Interview = require("../models/Interview");
const asyncHandler = require("../utils/asyncHandler");
const { generateQuestions } = require("../services/aiService");

const generateFunctionName = (question) => {
  return question
    .replace(/^write a function to\s+/i, "")
    .replace(/^create a function to\s+/i, "")
    .replace(/^implement a function to\s+/i, "")
    .replace(/^write a program to\s+/i, "")
    .replace(/[^\w\s]/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 4) // keep first 4 words only
    .map((word, index) =>
      index === 0
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join("");
};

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

      generatedQuestions.forEach((q, index) => {
        console.log(`${index + 1}. [${q.type}] ${q.question}`);
      });

      // Save generated questions into the database

      questions = await Promise.all(
        generatedQuestions.map(async (item, index) => {
          if (
            item.type?.toLowerCase() === "coding" &&
            !item.coding?.starterCode
          ) {
            const functionName = generateFunctionName(item.question);

            item.coding = {
              ...item.coding,

              starterCode: {
                javascript: `function ${functionName}(arr) {

  // Write your code here

}`,
                python: `def ${functionName}(arr):

    pass`,
                cpp: `int ${functionName}(vector<int>& arr) {

}`,
              },
            };
          }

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

      console.table({
        savedQuestions: questions.length,

        interviewId,
      });

      questions.forEach((q) => {
        console.log(`#${q.order} | ${q.type} | ${q.difficulty}`);
      });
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
      console.log("================================");
      console.log("QUESTION TYPE:", item.type);
      console.log("STARTER CODE BEFORE SAVE:");
      console.log(item.coding?.starterCode);
      console.log("================================");

      if (item.type?.toLowerCase() === "coding" && !item.coding?.starterCode) {
        const functionName = generateFunctionName(item.question);

        item.coding = {
          ...item.coding,

          starterCode: {
            javascript: `function ${functionName}(arr) {

  // Write your code here

}`,
            python: `def ${functionName}(arr):

    pass`,
            cpp: `int ${functionName}(vector<int>& arr) {

}`,
          },
        };
      }

      console.log("STARTER CODE BEFORE SAVE:");

      console.log(item.coding?.starterCode);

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
