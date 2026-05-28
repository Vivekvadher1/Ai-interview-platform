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
        default: "",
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
      codingAnswer: {
        code: {
          type: String,
          default: "",
        },

        language: {
          type: String,
          default: "",
        },

        output: {
          type: String,
          default: "",
        },

        passedTestCases: {
          type: Number,
          default: 0,
        },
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