// --------------- Groq Cloud -----------------
const client = require("./aiClient");

const getQuestionDistribution = (questionCount) => {
  switch (questionCount) {
    case 5:
      return {
        technical: 2,
        coding: 2,
        behavioral: 1,
      };

    case 10:
      return {
        technical: 4,
        coding: 4,
        behavioral: 2,
      };

    case 15:
      return {
        technical: 6,
        coding: 6,
        behavioral: 3,
      };

    default:
      return {
        technical: 4,
        coding: 4,
        behavioral: 2,
      };
  }
};

// ---------------- GENERATE QUESTIONS ----------------
const generateQuestions = async ({
  role,
  experience,
  difficulty,
  technologies,
  questionCount = 10,
}) => {
  const distribution = getQuestionDistribution(questionCount);

  console.log({
    questionCount,
    distribution,
  });

  const prompt = `
You are a senior FAANG interviewer.

Generate EXACTLY ${questionCount} interview questions.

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

- ${distribution.technical} Technical questions
- ${distribution.coding} Coding questions
- ${distribution.behavioral} Behavioral questions

QUESTION RULES:

Technical:
- Ask theory/concept questionss

Behavioral:
- Ask teamwork/problem solving questions

Coding:
- Ask real DSA/problem-solving questions
- MUST include coding object

IMPORTANT:
Coding questions MUST include:
- starterCode

starterCode MUST contain ONLY function skeletons.

DO NOT provide the solution.

DO NOT implement the algorithm.

Good Example:

"starterCode": {
  "javascript": "function twoSum(nums, target) { /* Write your code here */ }",
  "python": "def two_sum(nums, target): pass",
  "cpp": "vector<int> twoSum(vector<int>& nums, int target) { /* Write your code here */ }"
}

BAD EXAMPLE:

function findMax(arr) {
  let max = arr[0];
  ...
}

Never provide solved code.
Only provide starter templates.

IMPORTANT:
- Python must include pass.
- C++ must include full function body skeleton.

Example:

"starterCode": {
  "javascript": "function twoSum(nums, target) { /* Write your code here */ }",
  "python": "def two_sum(nums, target): pass",
  "cpp": "vector<int> twoSum(vector<int>& nums, int target) { /* Write your code here */ }"
}

IMPORTANT:
- Never return incomplete code.
- Every function must include opening and closing braces.
- Python must include pass.
- C++ must include full function body skeleton.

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

"starterCode": {
  "javascript": "function twoSum(nums, target) { /* Write your code here */ }",
  "python": "def two_sum(nums, target): pass",
  "cpp": "vector<int> twoSum(vector<int>& nums, int target) { /* Write your code here */ }"
}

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

- exactly ${distribution.technical} Technical
- exactly ${distribution.coding} Coding
- exactly ${distribution.behavioral} Behavioral

IMPORTANT:

Use SHORT professional function names.

GOOD:
twoSum
isPalindrome
findMax
findMin
binarySearch
parseColor
validateSelector

BAD:
findTheMaximumValueInABinarySearchTree
checkIfAGivenStringIsAPalindrome
parseACSSColorStringAndReturnItsRGBValues

Function names should be 2-4 words maximum.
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

    const content = response.choices[0].message.content;

    // ---------------- CLEANUP ----------------

    const cleanedContent = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // ---------------- EXTRACT JSON ----------------

    const match = cleanedContent.match(/\[[\s\S]*\]/);

    if (!match) {
      throw new Error("Invalid AI response format");
    }


    console.log("========== RAW AI RESPONSE ==========");
    console.log(match[0]);
    console.log("=====================================");

    // let jsonString = match[0];

    // // Fix multiline starterCode strings returned by AI
    // jsonString = jsonString.replace(
    //   /"starterCode"\s*:\s*\{([\s\S]*?)\}/g,
    //   (block) => {
    //     return block
    //       .replace(/\r/g, "")
    //       .replace(/\n/g, "\\n");
    //   }
    // );

    const parsedQuestions = JSON.parse(match[0]);

    console.log(
      parsedQuestions.map((q) => ({
        type: q.type,
        difficulty: q.difficulty,
      })),
    );

    // ---------------- FORCE VALID TYPES ----------------

    const technicalQuestions = [];
    const codingQuestions = [];
    const behavioralQuestions = [];

    // Separate by type

    parsedQuestions.forEach((q) => {
      const type = q.type?.toLowerCase();

      if (type === "technical") {
        technicalQuestions.push({
          ...q,
          type: "Technical",
        });
      } else if (type === "coding") {
        codingQuestions.push({
          ...q,
          type: "Coding",
        });
      } else if (type === "behavioral") {
        behavioralQuestions.push({
          ...q,
          type: "Behavioral",
        });
      }
    });

    // ---------------- AUTO FILL MISSING TYPES ----------------

    // Ensure 2 technical

    while (technicalQuestions.length < distribution.technical) {
      technicalQuestions.push({
        question: "Explain JavaScript closures.",

        type: "Technical",

        difficulty: "Medium",

        technologies: ["JavaScript"],

        hints: ["Lexical scope"],

        expectedAnswer: "Closures allow inner functions to access outer scope.",
      });
    }

    // Ensure 2 coding

    while (codingQuestions.length < distribution.coding) {
      codingQuestions.push({
        question: "Write a function to reverse an array.",

        type: "Coding",

        difficulty: "Easy",

        technologies: ["JavaScript"],

        hints: ["Use loop or reverse()"],

        expectedAnswer: "Reverse array efficiently.",

        coding: {
          language: "javascript",

          starterCode: {
            javascript: `function reverseArray(arr) {

}`,
            python: `def reverseArray(arr):
    pass`,
            cpp: `#include <vector>
using namespace std;

vector<int> reverseArray(vector<int>& arr) {

}`,
          },

          constraints: ["1 <= arr.length <= 1000"],

          examples: [
            {
              input: "[1,2,3]",
              output: "[3,2,1]",
              explanation: "Reverse array order.",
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

    while (behavioralQuestions.length < distribution.behavioral) {
      behavioralQuestions.push({
        question: "Tell me about a difficult project challenge you solved.",

        type: "Behavioral",

        difficulty: "Medium",

        technologies: [],

        hints: ["Use STAR method"],

        expectedAnswer:
          "Candidate should explain challenge, action, and result.",
      });
    }

    // ---------------- FINAL STRUCTURE ----------------

    const finalQuestions = [
      ...technicalQuestions.slice(0, distribution.technical),

      ...codingQuestions.slice(0, distribution.coding),

      ...behavioralQuestions.slice(0, distribution.behavioral),
    ];

    return finalQuestions;
  } catch (error) {
    console.log("Question Generation Error:", error.message);

    return [];
  }
};

module.exports = {
  generateQuestions,
};
