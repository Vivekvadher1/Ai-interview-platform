const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
    getInterviewQuestions,
    generateInterviewQuestions
} = require("../controllers/questionController");

router.get(
    "/interview/:interviewId",
    protect,
    getInterviewQuestions
)

router.post(
    "/generate",
    protect,
    generateInterviewQuestions
);

module.exports = router;