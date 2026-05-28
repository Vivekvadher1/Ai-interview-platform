// const express = require("express");

// const {
//     generateInterviewQuestions,
//     getInterviewQuestions,
// } = require("../controllers/aiController");

// const {
//     protect,
// } = require("../middleware/authMiddleware");

// const router = express.Router();

// // Generate AI Questions
// router.post(
//     "/generate",
//     protect,
//     generateInterviewQuestions
// );

// // Get Interview Questions
// router.get(
//     "/:interviewId/questions",
//     protect,
//     getInterviewQuestions
// );

// module.exports = router;