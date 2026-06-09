const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  generatePracticeQuestion,
  evaluatePracticeAnswer,
  generateCodingPracticeQuestion,
  evaluateCodingPractice,
} = require("../controllers/practiceController");
const router = express.Router();

router.post("/question", protect, generatePracticeQuestion);

router.post("/evaluate", protect, evaluatePracticeAnswer);

router.post("/coding-question", protect, generateCodingPracticeQuestion);

router.post("/coding-evaluate", protect, evaluateCodingPractice);

module.exports = router;
