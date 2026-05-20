const Interview = require("../models/Interview");

const createInterview = async (req, res) => {
  try {
    const { role, experience, difficulty, technologies } = req.body;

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

module.exports = {
  createInterview,
};
