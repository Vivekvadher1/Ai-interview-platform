const Answer = require("../models/Answer");
const Question = require("../models/Question");

const asyncHandler = require("../utils/asyncHandler");

// ---------------- Get Coding Question -------------------
const getCodingQuestion = asyncHandler(async (req, res) => {
    const question = await Question.findById(req.params.id);

    if (!question) {
        res.status(404);

        throw new Error("Question not found");
    }
    res.json(question);
});


// ---------------- Submit Answer ------------------
const submitCodingAnswer = asyncHandler(async (req, res) => {
    const {
        interviewId,
        questionId,
        code,
        language,
        output
    } = req.body;


    if (
        !interviewId ||
        !questionId ||
        !code
    ) {
        res.status(400);

        throw new Error("Missing required fields");
    }


    const question = await Question.findById(questionId);

    if (!question) {
        res.status(404);

        throw new Error("Question not found");
    }

    const answer = await Answer.create({
        interview: interviewId,
        question: questionId,
        answer: code,

        language,

        output,

        type: "Coding",
    });

    res.status(201).json(answer);
});

module.exports = { getCodingQuestion, submitCodingAnswer };
