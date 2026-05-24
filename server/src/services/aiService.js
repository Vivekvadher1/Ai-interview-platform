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

// ------------------ Generate Interview Questions -------------

const generateQuestions = async ({
  role,
  experience,
  difficulty,
  technologies,
}) => {
  const prompt = `
    Generate 5 technical interview questions.

      Role: ${role}
      Experience: ${experience} years
      Difficulty: ${difficulty}
      Technologies: ${(technologies || []).join(", ")}

      IMPORTANT:
      Return ONLY valid JSON.

      Format:
      [
        {
          "question": "Explain React hooks"
        }
      ]

        Do not add markdown.
    Do not add explanation.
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

  // ---------- AI Response ----------

  const content = response.choices[0].message.content;

  // ---------- Cleanup ----------
  const cleanedContent = content
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  // ---------- PARSE JSON ----------

  try {
    return JSON.parse(cleanedContent);
  } catch (error) {
    const match = cleaned.match(/\[[\s\S]*\]/);

    if (!match) {
      throw new Error("Invalid AI response format");
    }

    return JSON.parse(match[0]);
  }
};

module.exports = {
  generateQuestions,
};
