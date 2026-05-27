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

Generate 5 realistic interview questions.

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
5. Include mixed question types:

   * Technical
   * Behavioral
   * Coding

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

"expectedAnswer": "Candidate should explain lifecycle behavior and dependency tracking."

}
]

QUESTION TYPE RULES:

* Technical → theory/concepts
* Behavioral → teamwork/problem solving
* Coding → algorithm/problem solving

DIFFICULTY RULES:

* Easy
* Medium
* Hard

TECH RULES:

* technologies must match provided stack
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
      .replace(/json/g, "")
      .replace(/`/g, "")
      .trim();
    
    // ---------------- EXTRACT JSON ----------------

    const match = cleanedContent.match(/\[[\s\S]*\]/);

    if (!match) {
      throw new Error("Invalid AI response format");
    }

    return JSON.parse(match[0]);
  } catch (error) {
    console.log("Question Generation Error:", error.message);

    return [];
  }
};

module.exports = {
  generateQuestions,
};
