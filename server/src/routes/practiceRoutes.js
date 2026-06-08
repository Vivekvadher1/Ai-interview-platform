const express =  require("express");
const {protect} = require("../middleware/authMiddleware")
const { generatePracticeQuestion, evaluatePracticeAnswer } = require("../controllers/practiceController");
const router = express.Router();

router.post("/question", protect , generatePracticeQuestion);

router.post("/evaluate", protect, evaluatePracticeAnswer);

module.exports = router;