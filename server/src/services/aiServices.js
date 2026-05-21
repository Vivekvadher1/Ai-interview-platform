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

const OpenAI =
    require("openai");

const client =
    new OpenAI({
        apiKey:
            process.env.GROQ_API_KEY,

        baseURL:
            "https://api.groq.com/openai/v1",
    });

const generateQuestions =
    async ({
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
Technologies: ${technologies.join(", ")}

Return only questions.
`;

        const response =
            await client.chat.completions.create({
                model:
                    "llama-3.3-70b-versatile",

                messages: [
                    {
                        role: "user",
                        content: prompt,
                    },
                ],

                temperature: 0.7,
            });

        return response
            .choices[0]
            .message
            .content;
    };

module.exports = {
    generateQuestions,
};