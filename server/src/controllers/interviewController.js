const Interview = require("../models/Interview");
const asyncHandler = require("../utils/asyncHandler");

const createInterview = asyncHandler(async (req, res) => {
  const { role, experience, difficulty, technologies } = req.body;

  if (!role || !experience || !difficulty) {
    res.status(400);

    throw new Error("All fields are required");
  }

  const interview = await Interview.create({
    user: req.user._id,
    role,
    experience,
    difficulty,
    technologies,
  });

  res.status(201).json(interview);
});

const getInterviews = asyncHandler(async (req, res) => {
  const interviews = await Interview.find({
    user: req.user._id,
  })
    .populate("user", "name email")

    .sort({
      createdAt: -1,
    });

  res.json(interviews);
});

const getInterviewById = asyncHandler(async (req, res) => {
  const interview = await Interview.findById(req.params.id);

  if (!interview) {
    return res.status(404);
    throw new Error("Interview id not scheduled");
  }

  // Security Check
  if (interview.user.toString() !== req.user._id.toString()) {
    return res.status(401);
    throw new Error("Not Authorized");
  }

  res.json(interview);
});

module.exports = {
  createInterview,
  getInterviews,
  getInterviewById,
};
