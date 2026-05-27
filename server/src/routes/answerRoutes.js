const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
    submitAnswers,
    getInterviewResults
} = require("../controllers/answerController");

const router = express.Router();

router.post("/submit", protect, submitAnswers);
router.get("/interview/:id", protect, getInterviewResults);

module.exports = router;
