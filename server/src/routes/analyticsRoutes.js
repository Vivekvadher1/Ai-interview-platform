const express = require("express");

const {
    getAnalyticsOverview,
    getPerformanceChart,
} = require("../controllers/analyticsController");

const {
    protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

// ---------------- OVERVIEW ----------------

router.get(
    "/overview",
    protect,
    getAnalyticsOverview
);

// ---------------- PERFORMANCE CHART ----------------

router.get(
    "/performance-chart",
    protect,
    getPerformanceChart
);

module.exports = router;