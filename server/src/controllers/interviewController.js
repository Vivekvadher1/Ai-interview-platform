const Interview = require("../models/Interview");

const asyncHandler = require("../utils/asyncHandler");

// ----------------------- Create Interview ------------------

const createInterview = asyncHandler(async (req, res) => {

  const { role, experience, difficulty, technologies } = req.body;

  // ---------- Validation ----------

  if (!role || !experience || !difficulty) {
    res.status(400);

    throw new Error("All fields are required");
  }

  // ---------- Create Interview ----------
  const interview = await Interview.create({
    user: req.user._id,
    role,
    experience,
    difficulty,
    technologies,
  });

  res.status(201).json(interview);
});

// ---------- Get All Interview ----------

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

// ---------- Get Interview By ID ----------
const getInterviewById = asyncHandler(async (req, res) => {
  const interview = await Interview.findById(req.params.id);

  if (!interview) {
     res.status(404);
    throw new Error("Interview not scheduled");
  }

  // ------- Authorization -------------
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
