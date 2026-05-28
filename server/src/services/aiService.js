// const {
//     GoogleGenerativeAI,
// } = require(
//     "@google/generative-ai"
// );

// const genAI =
//     new GoogleGenerativeAI(
//         process.env.GEMINI_API_KEY
//     );

// const model =
//     genAI.getGenerativeModel({
//         model: "gemini-2.0-flash",
//     });

// const generateQuestions =
//     async ({
//         role,
//         experience,
//         difficulty,
//         technologies,
//     }) => {

//         const prompt = `
// Generate 5 interview questions.

// Role: ${role}

// Experience: ${experience} years

// Difficulty: ${difficulty}

// Technologies:
// ${technologies.join(",")}

// Include:
// - technical questions
// - behavioral questions
// - coding questions

// Return plain numbered list.
// `;

//         const result =
//             await model.generateContent(
//                 prompt
//             );

//         const response =
//             result.response.text();

//         return response;
//     };

// module.exports = {
//     generateQuestions,
// };

// --------------- Groq Cloud -----------------

const client = require("./aiClient");

// ---------------- GENERATE QUESTIONS ----------------

const generateQuestions = async ({
  role,
  experience,
  difficulty,
  technologies,
}) => {
  const prompt = `
You are a senior FAANG interviewer.

Generate EXACTLY 5 interview questions.

Role:
${role}

Experience:
${experience} years

Difficulty:
${difficulty}

Technologies:
${(technologies || []).join(", ")}

IMPORTANT RULES:

1. Return ONLY valid JSON
2. No markdown
3. No explanation
4. Questions must feel realistic
5. Use EXACT distribution:

- 2 Technical questions
- 2 Coding questions
- 1 Behavioral question

QUESTION RULES:

Technical:
- Ask theory/concept questions

Behavioral:
- Ask teamwork/problem solving questions

Coding:
- Ask real DSA/problem-solving questions
- MUST include coding object

IMPORTANT:
Coding questions MUST include:
- starterCode
- constraints
- examples
- testCases

RESPONSE FORMAT:

[
  {
    "question": "Explain React useEffect lifecycle.",

    "type": "Technical",

    "difficulty": "Medium",

    "technologies": ["React"],

    "hints": [
      "Discuss dependency array",
      "Mention cleanup function"
    ],

    "expectedAnswer":
      "Candidate should explain lifecycle behavior."
  },

  {
    "question":
      "Write a function to find two numbers that add up to target.",

    "type": "Coding",

    "difficulty": "Medium",

    "technologies": ["JavaScript"],

    "hints": [
      "Use hashmap",
      "Optimize lookup"
    ],

    "expectedAnswer":
      "Use hashmap for O(n) complexity.",

    "coding": {
      "language": "javascript",

      "starterCode":
"function twoSum(nums, target) {\\n\\n}",

      "constraints": [
        "2 <= nums.length <= 1000",
        "-10^9 <= nums[i] <= 10^9"
      ],

      "examples": [
        {
          "input": "[2,7,11,15], 9",
          "output": "[0,1]",
          "explanation":
            "nums[0] + nums[1] = 9"
        }
      ],

      "testCases": [
        {
          "input": "[2,7,11,15], 9",
          "output": "[0,1]"
        },
        {
          "input": "[3,2,4], 6",
          "output": "[1,2]"
        }
      ]
    }
  }
]

ALLOWED TYPES ONLY:
- Technical
- Coding
- Behavioral

IMPORTANT:
Make sure response contains:
- exactly 2 Technical
- exactly 2 Coding
- exactly 1 Behavioral
`;

  try {
    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],

      temperature: 0.7,
    });

    // ---------------- AI RESPONSE ----------------

    const content =
      response.choices[0].message.content;

    // ---------------- CLEANUP ----------------

    const cleanedContent = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // ---------------- EXTRACT JSON ----------------

    const match =
      cleanedContent.match(/\[[\s\S]*\]/);

    if (!match) {
      throw new Error(
        "Invalid AI response format"
      );
    }

    const parsedQuestions = JSON.parse(match[0]);

// ---------------- FORCE VALID TYPES ----------------

const technicalQuestions = [];
const codingQuestions = [];
const behavioralQuestions = [];

// Separate by type

parsedQuestions.forEach((q) => {

  const type =
    q.type?.toLowerCase();

  if (type === "technical") {
    technicalQuestions.push({
      ...q,
      type: "Technical",
    });
  }

  else if (type === "coding") {
    codingQuestions.push({
      ...q,
      type: "Coding",
    });
  }

  else if (type === "behavioral") {
    behavioralQuestions.push({
      ...q,
      type: "Behavioral",
    });
  }
});

// ---------------- AUTO FILL MISSING TYPES ----------------

// Ensure 2 technical

while (technicalQuestions.length < 2) {
  technicalQuestions.push({
    question:
      "Explain JavaScript closures.",

    type: "Technical",

    difficulty: "Medium",

    technologies: ["JavaScript"],

    hints: [
      "Lexical scope",
    ],

    expectedAnswer:
      "Closures allow inner functions to access outer scope.",
  });
}

// Ensure 2 coding

while (codingQuestions.length < 2) {
  codingQuestions.push({
    question:
      "Write a function to reverse an array.",

    type: "Coding",

    difficulty: "Easy",

    technologies: ["JavaScript"],

    hints: [
      "Use loop or reverse()",
    ],

    expectedAnswer:
      "Reverse array efficiently.",

    coding: {
      language: "javascript",

      starterCode:
`function reverseArray(arr) {

}`,

      constraints: [
        "1 <= arr.length <= 1000",
      ],

      examples: [
        {
          input: "[1,2,3]",
          output: "[3,2,1]",
          explanation:
            "Reverse array order.",
        },
      ],

      testCases: [
        {
          input: "[1,2,3]",
          output: "[3,2,1]",
        },
      ],
    },
  });
}

// Ensure 1 behavioral

while (behavioralQuestions.length < 1) {
  behavioralQuestions.push({
    question:
      "Tell me about a difficult project challenge you solved.",

    type: "Behavioral",

    difficulty: "Medium",

    technologies: [],

    hints: [
      "Use STAR method",
    ],

    expectedAnswer:
      "Candidate should explain challenge, action, and result.",
  });
}

// ---------------- FINAL STRUCTURE ----------------

const finalQuestions = [
  ...technicalQuestions.slice(0, 2),

  ...codingQuestions.slice(0, 2),

  ...behavioralQuestions.slice(0, 1),
];

return finalQuestions;

  } catch (error) {

    console.log(
      "Question Generation Error:",
      error.message
    );

    return [];
  }
};

module.exports = {
  generateQuestions,
};
