const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  generatePracticeQuestion,
  evaluatePracticeAnswer,
  generateCodingPracticeQuestion,
  evaluateCodingPractice,
  getcodingHistory,
  getCodingSubmissionById,
  getCodingAnalytics,
} = require("../controllers/practiceController");
const router = express.Router();

router.post("/question", protect, generatePracticeQuestion);

router.post("/evaluate", protect, evaluatePracticeAnswer);

router.post("/coding-question", protect, generateCodingPracticeQuestion);

router.post("/coding-evaluate", protect, evaluateCodingPractice);

router.get("/coding-history", protect, getcodingHistory);

router.get("/coding-history/:id", protect, getCodingSubmissionById);

router.get("/coding-analytics", protect, getCodingAnalytics);

module.exports = router;
