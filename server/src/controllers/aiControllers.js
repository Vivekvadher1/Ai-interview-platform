const Interview = require("../models/Interview");
const Question = require("../models/Question");
const { generateQuestions } = require("../services/aiServices");

const generateInterviewQuestions = async (req, res) => {
    try {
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
            return res.status(401).json({
                message: "Not Authorized",
            });
        }

        // Generate AI Response

        const aiResponse = await generateQuestions({
            role: interview.role,
            experience: interview.experience,
            difficulty: interview.difficulty,
            technologies: interview.technologies,
        });

        // Split Question
        const questionLines = aiResponse.split("\n").filter(Boolean);

        // Save to Database
        const savedQuestion = [];

        for (const line of questionLines) {
            const question = await Question.create({
                interview: interview._id,
                question: line,
                type: "Technical",
            });

            savedQuestion.push(question);
        }

        res.json(savedQuestion);
    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server Error",
        });
    }
};

module.exports = {
    generateInterviewQuestions,
};
