const express = require("express");

const { createInterview, getInterviews, getInterviewById, deleteInterview } = require("../controllers/interviewController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createInterview);

router.get("/", protect, getInterviews);

router.delete("/:id", protect, deleteInterview);

router.get(
    "/:id",
    protect,
    getInterviewById
);

module.exports = router;
