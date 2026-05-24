const Question = require("../models/Question");
const asyncHandler = require("../utils/asyncHandler");

exports.getInterviewQuestions = asyncHandler(async (req, res) => {

    const { interviewId } = req.params;

    const questions = await Question.find({
        interview: interviewId,
    }).sort({ createdAt: 1 });

    res.status(200).json(questions);

}
)