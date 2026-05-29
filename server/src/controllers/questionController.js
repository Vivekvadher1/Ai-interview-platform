// const Question = require("../models/Question");

// const Interview = require("../models/Interview");

// const asyncHandler = require("../utils/asyncHandler");

// const { generateQuestions } = require("../services/aiService");

// // ------------------- Get Interview Question ------------------
// const getInterviewQuestions = asyncHandler(async (req, res) => {
//     const { interviewId } = req.params;

//     // ---------------- FIND INTERVIEW ----------------

//     const interview = await Interview.findById(interviewId);

//     if (!interview) {
//         res.status(404);

//         throw new Error("Interview not found");
//     }

//     // ---------------- AUTHORIZATION ----------------

//     if (interview.user.toString() !== req.user._id.toString()) {
//         res.status(401);

//         throw new Error("Not authorized");
//     }

//     // ---------------- FIND QUESTIONS ----------------

//     const questions = await Question.find({
//         interview: interviewId,
//     }).sort({ createdAt: 1 });

//     res.status(200).json(questions);
// });

// // ---------------------- Generate Interview Question -------------------

// const generateInterviewQuestions = asyncHandler(async (req, res) => {
//     const { interviewId } = req.body;

//     // ------------------- Validation ---------------
//     if (!interviewId) {
//         res.status(400);

//         throw new Error("Interview ID is required");
//     }

//     // ------------- Find Interview -----------------
//     const interview = await Interview.findById(interviewId);

//     if (!interview) {
//         res.status(404);

//         throw new Error("Interview not found");
//     }

//     // ---------------- AUTHORIZATION ----------------

//     if (interview.user.toString() !== req.user._id.toString()) {
//         res.status(401);

//         throw new Error("Not authorized");
//     }

//     // ---------------- REMOVE OLD QUESTIONS ----------------

//     await Question.deleteMany({
//         interview: interviewId,
//     });

//     // ------------------ Generate Question ----------
//     const generatedQuestions = await generateQuestions({
//         role: interview.role,
//         experience: interview.experience,
//         difficulty: interview.difficulty,
//         technologies: interview.technologies,
//     });


//     // ---------------- Save Question -------------
//     const savedQuestion = await Promise.all(
//         generatedQuestions.map(async (item, index) => {
//             return await Question.create({
//                 interview: interviewId,
//                 question: item.question,
//                 type: item.type || "Technical",
//                 difficulty: item.difficulty || "Medium",
//                 technologies: item.technologies || [],
//                 hints: item.hints || [],
//                 expectedAnswer: item.expectedAnswer || "",
//                 order: index + 1,
//             });
//         }),
//     );

//     // ---------------- Response ---------------
//     res.status(200).json(savedQuestion);
// });

// module.exports = {
//     generateInterviewQuestions,
//     getInterviewQuestions,
// };

// =======================================

const Question = require("../models/Question");
const Interview = require("../models/Interview");
const asyncHandler = require("../utils/asyncHandler");
const { generateQuestions } = require("../services/aiService");

// ------------------- Get / Generate Interview Questions On-The-Fly ------------------
const getInterviewQuestions = asyncHandler(async (req, res) => {
    const { interviewId } = req.params;

    // LOG 1: Check if the endpoint is even being hit
    console.log("=== 📥 GET INTERVIEW QUESTIONS HIT ===");
    console.log("Target Interview ID:", interviewId);

    // 1. FIND INTERVIEW
    const interview = await Interview.findById(interviewId);
    if (!interview) {
        console.log("❌ Error: Interview ID not found in database.");
        res.status(404);
        throw new Error("Interview not found");
    }

    // 2. AUTHORIZATION
    if (interview.user.toString() !== req.user._id.toString()) {
        console.log("❌ Error: User unauthorized for this interview session.");
        res.status(401);
        throw new Error("Not authorized");
    }

    // 3. CHECK FOR EXISTING QUESTIONS
    console.log("🔍 Checking MongoDB for existing questions...");
    let questions = await Question.find({ interview: interviewId }).sort({ order: 1 });
    console.log(`📊 Found ${questions.length} existing questions in the database.`);

    // 4. GENERATION CONDITIONAL BLOCK
    if (!questions || questions.length === 0) {
        console.log("🚀 NO QUESTIONS FOUND! Triggering live AI Generation service now...");

        try {
            console.log("🤖 Requesting payload from aiService.generateQuestions()...");
            const generatedQuestions = await generateQuestions({
                role: interview.role,
                experience: interview.experience,
                difficulty: interview.difficulty,
                technologies: interview.technologies,
            });

            console.log(`✅ AI successfully generated ${generatedQuestions?.length || 0} questions.`);

            // Save generated questions into the database
            questions = await Promise.all(
                generatedQuestions.map(async (item, index) => {
                    return await Question.create({
                        interview: interviewId,
                        question: item.question,
                        type:
                            item.type?.charAt(0).toUpperCase() +
                            item.type?.slice(1).toLowerCase() ||
                            "Technical",
                        difficulty:
                            item.difficulty?.charAt(0).toUpperCase() +
                            item.difficulty?.slice(1).toLowerCase() ||
                            "Medium",
                        technologies: item.technologies || [],
                        hints: item.hints || [],
                        expectedAnswer: item.expectedAnswer || "",
                        coding: item.coding || {},
                        order: index + 1,
                    });
                })
            );
            console.log("💾 Freshly generated questions securely cached in MongoDB.");
        } catch (aiError) {
            console.error("💥 CRITICAL AI ERROR:", aiError);
            res.status(500);
            throw new Error("Failed to dynamically generate interview criteria.");
        }
    } else {
        console.log("♻️ Skipping AI Generation: Serving existing questions from DB cache.");
    }

    console.log("=== 📤 SENDING RESPONSE TO FRONTEND ===");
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
    });

    const savedQuestions = await Promise.all(
        generatedQuestions.map(async (item, index) => {
            return await Question.create({
                interview: interviewId,
                question: item.question,
                type:
                    item.type?.charAt(0).toUpperCase() +
                    item.type?.slice(1).toLowerCase() ||
                    "Technical",
                difficulty:
                    item.difficulty?.charAt(0).toUpperCase() +
                    item.difficulty?.slice(1).toLowerCase() ||
                    "Medium",
                technologies: item.technologies || [],
                hints: item.hints || [],
                expectedAnswer: item.expectedAnswer || "",
                coding: item.coding || {},
                order: index + 1,
            });
        })
    );

    res.status(200).json(savedQuestions);
});

module.exports = {
    generateInterviewQuestions,
    getInterviewQuestions,
};