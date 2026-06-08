const { evaluateAnswer } = require("../services/evaluationService");
const { generatePracticeQuestionAI } = require("../services/practiceService");
const asyncHandler = require("../utils/asyncHandler");

const generatePracticeQuestion = asyncHandler(async (req, res) => {
    const { skill, difficulty } = req.body;

    if (!skill || !difficulty) {
        res.status(400);
        throw new Error(
            " Skill and Difficulty are required"
        );
    }

    const result = await generatePracticeQuestionAI({
        skill, difficulty
    });

    res.json({
        success: true,
        question: result.question,
    });
});

const evaluatePracticeAnswer = asyncHandler(async (req, res) => {
    const { question, answer } = req.body;

    if (!question || !answer) {
        res.status(400);
        throw new Error(
            " Question and Answer are required"
        )
    }

    const evaluation = await evaluateAnswer({
        question, answer
    });

    res.json({
        success: true,
        evaluation,
    });
})

module.exports = {
    generatePracticeQuestion, evaluatePracticeAnswer
}