const Interview = require("../models/Interview");
const Question = require("../models/Question");
const { generateQuestions } = require("../services/aiServices");
const asyncHandler = require("../utils/asyncHandler");

const generateInterviewQuestions = asyncHandler(async (req, res) => {
    const { interviewId } = req.body;

    // Find Interview
    const interview = await Interview.findById(interviewId);

    if (!interview) {
        return res.status(404).json({
            message: "Interview not Scheduled",
        });
    }

    // Security check

    if (interview.user.toString() !== req.user._id.toString()) {
        return res.status(401);
        throw new Error("Not Authorized");
    }

    // ----------- Delete Old Question -----------
    await Question.deleteMany({
        interview: interview._id,
    })

    // Generate AI Response

    const aiResponse = await generateQuestions({
        role: interview.role,
        experience: interview.experience,
        difficulty: interview.difficulty,
        technologies: interview.technologies,
    });

    // Split Question
    const questionLines = aiResponse;

    // Save to Database
    const savedQuestion = [];

    for (const item of questionLines) {
        const question = await Question.create({
            interview: interview._id,
            question: item.question,
            type: "Technical",
        });

        savedQuestion.push(question);
    }

    res.json(savedQuestion);
});

const getInterviewQuestions = asyncHandler(async (req, res) => {

    const {interviewId} = req.params;

    const questions = await Question.find({
        interview: interviewId,
    });

    res.json(questions);
});

module.exports = {
    generateInterviewQuestions,
    getInterviewQuestions,
};
