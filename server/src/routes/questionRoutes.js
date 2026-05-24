const express = require("express");
const { getInterviewQuestions } = require("../controllers/questionController");

const router = express.Router();

router.get(
    "/interview/:interviewId",
    getInterviewQuestions
)

module.exports = router;