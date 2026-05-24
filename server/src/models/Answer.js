const mongoose = require("mongoose");

const answerSchema =
  new mongoose.Schema(
    {
      interview: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Interview",
        index: true,
      },

      question: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question",
        index: true,
      },

      answer: {
        type: String,
        required: true,
      },

      feedback: {
        type: String,
        default: "",
      },

      score: {
        type: Number,
        default: 0,
      },

      strengths: {
        type: [String],
        default: [],
      },

      weaknesses: {
        type: [String],
        default: [],
      },

      communication: {
        type: Number,
        default: 0,
      },

      technicalKnowledge: {
        type: Number,
        default: 0,
      },

      problemSolving: {
        type: Number,
        default: 0,
      },

      confidence: {
        type: Number,
        default: 0,
      },

      recommendation: {
        type: String,
        default: "",
      },

    },
    {
      timestamps: true,
    }
  );


module.exports =
  mongoose.model(
    "Answer",
    answerSchema
  );