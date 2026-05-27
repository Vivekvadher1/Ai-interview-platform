const Question = require("../models/Question");

const Interview = require("../models/Interview");

const asyncHandler = require("../utils/asyncHandler");

const { generateQuestions } = require("../services/aiService");

// ------------------- Get Interview Question ------------------
const getInterviewQuestions = asyncHandler(async (req, res) => {
    const { interviewId } = req.params;

    // ---------------- FIND INTERVIEW ----------------

    const interview = await Interview.findById(interviewId);

    if (!interview) {
        res.status(404);

        throw new Error("Interview not found");
    }

    // ---------------- AUTHORIZATION ----------------

    if (interview.user.toString() !== req.user._id.toString()) {
        res.status(401);

        throw new Error("Not authorized");
    }

    // ---------------- FIND QUESTIONS ----------------

    const questions = await Question.find({
        interview: interviewId,
    }).sort({ createdAt: 1 });

    res.status(200).json(questions);
});

// ---------------------- Generate Interview Question -------------------

const generateInterviewQuestions = asyncHandler(async (req, res) => {
    const { interviewId } = req.body;

    // ------------------- Validation ---------------
    if (!interviewId) {
        res.status(400);

        throw new Error("Interview ID is required");
    }

    // ------------- Find Interview -----------------
    const interview = await Interview.findById(interviewId);

    if (!interview) {
        res.status(404);

        throw new Error("Interview not found");
    }

    // ---------------- AUTHORIZATION ----------------

    if (interview.user.toString() !== req.user._id.toString()) {
        res.status(401);

        throw new Error("Not authorized");
    }

    // ---------------- REMOVE OLD QUESTIONS ----------------

    await Question.deleteMany({
        interview: interviewId,
    });

    // ------------------ Generate Question ----------
    const generatedQuestions = await generateQuestions({
        role: interview.role,
        experience: interview.experience,
        difficulty: interview.difficulty,
        technologies: interview.technologies,
    });


    // ---------------- Save Question -------------
    const savedQuestion = await Promise.all(
        generatedQuestions.map(async (item, index) => {
            return await Question.create({
                interview: interviewId,
                question: item.question,
                type: item.type || "Technical",
                difficulty: item.difficulty || "Medium",
                technologies: item.technologies || [],
                hints: item.hints || [],
                expectedAnswer: item.expectedAnswer || "",
                order: index + 1,
            });
        }),
    );

    // ---------------- Response ---------------
    res.status(200).json(savedQuestion);
});

module.exports = {
    generateInterviewQuestions,
    getInterviewQuestions,
};
