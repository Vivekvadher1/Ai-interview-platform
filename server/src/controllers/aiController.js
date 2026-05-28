// const Interview = require("../models/Interview");
// const Question = require("../models/Question");
// const Answer = require("../models/Answer");

// const { generateQuestions } = require("../services/aiService");

// const asyncHandler = require("../utils/asyncHandler");

// // ----------------- Generate Interview Questions -------------
// const generateInterviewQuestions = asyncHandler(async (req, res) => {
//   const { interviewId } = req.body;

//   // ------------- Validate Interview ----------------
//   const interview = await Interview.findById(interviewId);

//   if (!interview) {
//     res.status(404);
//     throw new Error("Interview not Scheduled");
//   }

//   // ----------------------- Authorization --------------

//   if (interview.user.toString() !== req.user._id.toString()) {
//     res.status(401);
//     throw new Error("Not Authorized");
//   }

//   // ----------- Remove Old Question & Answer -----------
//   await Question.deleteMany({
//     interview: interview._id,
//   });

//   await Answer.deleteMany({
//     interview: interview._id,
//   });

//   // ---------------- Generate AI Questions --------------

//   const aiQuestions = await generateQuestions({
//     role: interview.role,
//     experience: interview.experience,
//     difficulty: interview.difficulty,
//     technologies: interview.technologies,
//   });

//   // Save to Database
//   const savedQuestions = [];

//   for (const item of aiQuestions) {
//     const savedQuestion = await Question.create({
//       interview: interview._id,
//       question: item.question,
//       type: "Technical",
//     });

//     savedQuestions.push(savedQuestion);
//   }

//   res.status(201).json(savedQuestions);
// });

// // -------------------- Get Interview Questions ------------
// const getInterviewQuestions = asyncHandler(async (req, res) => {
//   const { interviewId } = req.params;

//   const questions = await Question.find({
//     interview: interviewId,
//   });

//   res.json(questions);
// });

// module.exports = {
//   generateInterviewQuestions,
//   getInterviewQuestions,
// };
