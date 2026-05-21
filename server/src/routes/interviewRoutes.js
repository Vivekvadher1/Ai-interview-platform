const express = require("express");

const { createInterview, getInterviews } = require("../controllers/interviewController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createInterview);

router.get("/", protect, getInterviews);

module.exports = router;
