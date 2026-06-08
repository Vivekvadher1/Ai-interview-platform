const client = require("./aiClient");

const generatePracticeQuestionAI = async({
    skill,
    difficulty,
}) => {
    const prompt = `
    Generate ONE interview question.

    Skill: ${skill},
    Difficulty: ${difficulty},

    Rules:
- Return only JSON
- No markdown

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
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  const match = cleaned.match(/\{[\s\S]*\}/);

    if (!match) {
    throw new Error("Invalid AI response");
  }

  return JSON.parse(match[0]);
}

module.exports = {
  generatePracticeQuestionAI,
};