const mongoose =
  require("mongoose");

const interviewSchema =
  new mongoose.Schema(
    {
      user: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "User",

        required: true,
      },

      role: {
        type: String,

        required: true,
      },

      experience: {
        type: Number,

        required: true,
      },

      difficulty: {
        type: String,

        enum: [
          "Easy",
          "Medium",
          "Hard",
        ],

        required: true,
      },

      technologies: [
        {
          type: String,
        },
      ],
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Interview",
    interviewSchema
  );