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
- The starterCode must contain exactly ONE function
- functionName must exactly match the function in starterCode
- The solution should RETURN a value
- The solution should NOT use console.log()
- Include at least 3 test cases
- Include at least 1 example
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
  "testCases": [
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

module.exports = {
generatePracticeQuestionAI,
generateCodingPracticeQuestionAI,
};
