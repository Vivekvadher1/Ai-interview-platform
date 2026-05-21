const Interview = require("../models/Interview");

const createInterview = async (req, res) => {
  try {
    const { role, experience, difficulty, technologies } = req.body;

    if (!role || !experience || !difficulty) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const interview = await Interview.create({
      user: req.user._id,
      role,
      experience,
      difficulty,
      technologies,
    });

    res.status(201).json(interview);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({
      user: req.user._id,
    })
      .populate("user", "name email")

      .sort({
        createdAt: -1,
      });

    res.json(interviews);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getInterviewById = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({
        message: "Interview not found",
      });
    }

    // Security Check
    if (interview.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        message: " Not Authorized",
      });
    }

    res.json(interview);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Sever Error",
    });
  }
};

module.exports = {
  createInterview,
  getInterviews,
  getInterviewById,
};
