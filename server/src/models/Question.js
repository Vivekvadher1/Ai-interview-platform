const mongoose = require("mongoose");

// --------------- Test case -----------
const testCaseSchema = new mongoose.Schema(
  {
    input: {
      type: String,
      default: "",
    },
    output: {
      type: String,
      default: "",
    },
  },
  {
    _id: false,
  },
);

const questionSchema = new mongoose.Schema(
  {
    interview: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "Interview",

      required: true,
      index: true,
    },

    question: {
      type: String,

      required: true,
      trim: true,
    },

    type: {
      type: String,

      enum: ["Technical", "Behavioral", "Coding"],

      default: "Technical",

      required: true,
    },

    difficulty: {
      type: String,

      enum: ["Easy", "Medium", "Hard"],

      default: "Medium",
    },

    technologies: {
      type: [String],

      default: [],
    },

    coding: {
      language: {
        type: String,

        default: "",
      },

      starterCode: {
        javascript: {
          type: String,
          default: "",
        },
        python: {
          type: String,
          default: "",
        },
        cpp: {
          type: String,
          default: "",
        },
      },

      functionName: {
        type: String,
        default: "",
      },

      expectedOutput: {
        type: String,
        default: "",
      },

      constraints: {
        type: [String],
        default: [],
      },

      examples: [
        {
          input: {
            type: String,
            default: "",
          },

          output: {
            type: String,
            default: "",
          },

          explanation: {
            type: String,
            default: "",
          },
        },
      ],

      testCases: {
        type: [testCaseSchema],
        default: [],
      },
    },

    hints: {
      type: [String],
      default: [],
    },

    expectedAnswer: {
      type: String,
      default: "",
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Question", questionSchema);
