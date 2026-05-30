const express = require("express");
const router = express.Router();

const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const {
  getGlobalOverview,
  getGlobalSessions,
  getGlobalPerformanceTimeline,
  getCandidateSessionReport,
} = require("../controllers/adminController");

router.use(protect);
router.use(authorizeRoles("admin", "interviewer"));

router.get("/analytics/overview", getGlobalOverview);

router.get("/analytics/performance", getGlobalPerformanceTimeline)

router.get("/interviews", getGlobalSessions);

router.get("/reports/:interviewId", getCandidateSessionReport);

module.exports = router;
