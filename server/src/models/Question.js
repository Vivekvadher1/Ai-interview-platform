const mongoose =
  require("mongoose");

const questionSchema =
  new mongoose.Schema(
    {
      interview: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "Interview",

        required: true,
      },

      question: {
        type: String,

        required: true,
      },

      type: {
        type: String,

        enum: [
          "Technical",
          "Behavioral",
          "Coding",
        ],

        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Question",
    questionSchema
  );