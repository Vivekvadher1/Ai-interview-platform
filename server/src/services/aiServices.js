const {
    GoogleGenerativeAI,
} = require(
    "@google/generative-ai"
);

const genAI =
    new GoogleGenerativeAI(
        process.env.GEMINI_API_KEY
    );

const model =
    genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
    });

const generateQuestions =
    async ({
        role,
        experience,
        difficulty,
        technologies,
    }) => {

        const prompt = `
Generate 5 interview questions.

Role: ${role}

Experience: ${experience} years

Difficulty: ${difficulty}

Technologies:
${technologies.join(",")}

Include:
- technical questions
- behavioral questions
- coding questions

Return plain numbered list.
`;

        const result =
            await model.generateContent(
                prompt
            );

        const response =
            result.response.text();

        return response;
    };

module.exports = {
    generateQuestions,
};