const express = require("express");

const {
    generateInterviewQuestions,
    getInterviewQuestions,
} = require("../controllers/aiControllers");

const {
    protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Generate AI Questions
router.post(
    "/generate",
    protect,
    generateInterviewQuestions
);

// Get Interview Questions
router.get(
    "/:interviewId/questions",
    protect,
    getInterviewQuestions
);

module.exports = router;