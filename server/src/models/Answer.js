const mongoose = require("mongoose");

const answerSchema =
  new mongoose.Schema(
    {
      interview: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Interview",
      },

      question: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question",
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