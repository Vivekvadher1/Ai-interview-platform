const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { submitAnswers } = require("../controllers/answerController");

const router = express.Router();

router.post(
    "/submit",
    protect,
    submitAnswers
)

module.exports = router;