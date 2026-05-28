const express = require("express");
const { getCodingQuestion, submitCodingAnswer } = require("../controllers/codingController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get(
    "/question/:id",
    protect,
    getCodingQuestion
);

router.post(
    "/submit",
    protect,
    submitCodingAnswer
)

module.exports = router;

