const mongoose = require("mongoose");

const codingSubmissionSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        question: {
            type: String,
            required: true,
        },

        language: {
            type: String,
            required: true,
        },

        code: {
            type: String,
            required: true,
        },

        score: {
            type: Number,
            default: 0,
        },

        passed: {
            type: Number,
            default: 0,
        },

        total: {
            type: Number,
            default: 0,
        },


        verdict: {
            type: String,
            enum: [
                "Accepted",
                "Partially Accepted",
                "Wrong Answer",
                "Runtime Error",
                "Compilation Error",
            ],
            default: "Wrong Answer",
        },

        results: [
            {
                input: String,
                expected: String,
                actual: String,
                passed: Boolean,
                errorType: String,
            },
        ],
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "CodingSubmission",
    codingSubmissionSchema
);