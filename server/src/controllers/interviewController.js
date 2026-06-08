const Interview = require("../models/Interview");
const asyncHandler = require("../utils/asyncHandler");

// ----------------------- Create Interview ------------------
const createInterview = asyncHandler(async (req, res) => {
  const { role, experience, difficulty, technologies, questionCount } =
    req.body;

  // ---------- Validation ----------
  if (!role || experience === undefined || !difficulty) {
    res.status(400);
    throw new Error("All fields are required");
  }

  const allowedCount = [5, 10, 15];
  if (!allowedCount.includes(questionCount)) {
    res.status(400);
    throw new Error("Question count is not valid");
  }

  // ---------- Create Interview ----------
  const interview = await Interview.create({
    user: req.user._id,
    role,
    experience,
    difficulty,
    technologies: technologies || [],
    questionCount,
  });

  res.status(201).json(interview);
});

// ---------- Get All Interview (Pagination) ----------
const getInterviews = asyncHandler(async (req, res) => {
  let page = parseInt(req.query.page, 10);
  let limit = parseInt(req.query.limit, 10);

  if (isNaN(page) || page < 1) page = 1;
  if (isNaN(limit) || limit < 1) limit = 10;

  const skip = (page - 1) * limit;
  const queryFilter = { user: req.user._id };

  const [interviews, totalInterviews] = await Promise.all([
    Interview.find(queryFilter)
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(), // Returns fast, lightweight POJO objects instead of heavy Mongoose documen
    Interview.countDocuments(queryFilter),
  ]);

  //  Calculate total page sets
  const totalPages = Math.ceil(totalInterviews / limit);

  res.json({
    totalInterviews,
    totalPages,
    currentPage: page,
    limit,
    interviews,
  });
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
    res.status(401);
    throw new Error("Not Authorized");
  }

  res.json(interview);
});

// ------------------------- Delete -----------------
const deleteInterview = asyncHandler(async (req, res) => {
  const interview = await Interview.findById(req.params.id);

  if (!interview) {
    res.status(404);
    throw new Error("Interview not found");
  }

  if (interview.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error("Not Authorized to delete this interview");
  }

  await Interview.deleteOne({ _id: req.params.id });

  res.json({
    success: true,
    message: "Interview Deleted Successfully",
  });
});

module.exports = {
  createInterview,
  getInterviews,
  getInterviewById,
  deleteInterview,
};
