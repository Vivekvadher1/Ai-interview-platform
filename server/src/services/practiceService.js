const client = require("./aiClient");

// ---------------- Normal Practice ----------------

const generatePracticeQuestionAI = async ({
  skill,
  difficulty,
}) => {
  const prompt = `
Generate ONE interview question.

Skill: ${skill}
Difficulty: ${difficulty}

Rules:

* Return ONLY valid JSON
* No markdown
* No explanation

Format:

{
"question": "..."
}
`;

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

  const content =
    response.choices[0].message.content;

  const cleaned = content
    .replace(/`json/g, "")
    .replace(/`/g, "")
    .trim();

  const match = cleaned.match(/{[\s\S]*}/);

  if (!match) {
    throw new Error("Invalid AI response");
  }

  return JSON.parse(match[0]);
};

// ---------------- Coding Practice ----------------

const generateCodingPracticeQuestionAI = async ({
  skill,
  difficulty,
  language,
}) => {
  const prompt = `
Generate ONE coding interview question.

Skill: ${skill}
Difficulty: ${difficulty}
Programming Language: ${language}


IMPORTANT RULES:

- Generate starter code ONLY in ${language}
- Generate realistic interview-style questions
- Include 1-2 examples visible to the user
STARTER CODE RULES:

- NEVER generate a solved implementation.
- NEVER generate working logic.
- ONLY generate the function signature and placeholder code.
- The user must write the solution.

JavaScript example:

function maxSubarraySum(arr) {
    // Write your solution here
    return 0;
}

TypeScript example:

function maxSubarraySum(arr: number[]): number {
    // Write your solution here
    return 0;
}

Python example:

def max_subarray_sum(arr):
    # Write your solution here
    return 0

Java example:

public static int maxSubarraySum(int[] arr) {
    // Write your solution here
    return 0;
}

The starterCode must NEVER contain loops, conditionals, algorithm logic, or the actual solution.

For Java:
- Generate ONLY a static method.
- Do NOT generate class Solution.
- Do NOT generate class Main.
- The method must be public static.

Example:

public static int sumOfArray(int[] arr) {
    return 0;
}

CRITICAL:
Do NOT return "testCases".
The JSON property name MUST be:
"hiddenTestCases"
Return exactly:

{
  ...
  "examples": [],
  "hiddenTestCases": []
}

- Examples and hidden test cases MUST be different
- Return ONLY valid JSON
- No markdown
- No explanation

Format:

{
  "question": "",
  "language": "${language}",
  "starterCode": "",
  "functionName": "",
  "difficulty": "${difficulty}",

  "examples": [
    {
      "input": "",
      "output": ""
    }
  ],

  "hiddenTestCases": [
    {
      "input": "",
      "output": ""
    }                                                          
  ]
}
`;

  const response = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.4,
  });

  const content =
    response.choices[0].message.content;

  const cleaned = content
    .replace(/`json/g, "")
    .replace(/`/g, "")
    .trim();

  const match = cleaned.match(/{[\s\S]*}/);

  if (!match) {
    throw new Error("Invalid AI response");
  }

  const parsed = JSON.parse(match[0]);

  // Backward compatibility
  if (!parsed.hiddenTestCases && parsed.testCases) {
    parsed.hiddenTestCases = parsed.testCases
  }

  return parsed;
};

module.exports = {
  generatePracticeQuestionAI,
  generateCodingPracticeQuestionAI,
};
