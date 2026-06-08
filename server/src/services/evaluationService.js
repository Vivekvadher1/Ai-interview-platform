const client = require("./aiClient");

// ----------- Evaluate Interview Answer ----------

const evaluateAnswer = async ({ question, answer }) => {

  const cleanAnswer = answer?.trim() || "";

  const invalidAnswers = [
    "i don't know",
    "idk",
    "no idea",
    "n/a",
    "none",
    "skip",
    "skipped",
    "-"
  ];

    if (
    cleanAnswer.length < 20 ||
    invalidAnswers.includes(cleanAnswer.toLowerCase())
  ) {
    return {
      score: 0,
      feedback: "Answer is too short or incomplete.",
      strengths: [],
      weaknesses: ["No meaningful answer provided."],
      communication: 0,
      technicalKnowledge: 0,
      problemSolving: 0,
      confidence: 0,
      recommendation: "Provide a complete answer."
    };
  }

 const prompt = `
You are a strict FAANG Senior Technical Interviewer.

Evaluate the candidate answer against the question.

QUESTION:
${question}

ANSWER:
${answer}

SCORING RULES:

- Score from 0 to 10.
- Be extremely strict.
- Do NOT reward generic answers.
- Do NOT assume knowledge that is not explicitly written.
- If the answer only partially addresses the question, score <= 5.
- If the answer misses major requirements, score <= 4.
- If the answer is vague, generic, or incomplete, score <= 3.
- If the answer is completely incorrect, score = 0-2.
- Only give 8+ when the answer is detailed, accurate, and covers most key points.
- Only give 10 for exceptional expert-level answers.

For technical questions evaluate:
1. Technical accuracy
2. Completeness
3. Relevance to the question
4. Problem solving ability
5. Communication clarity

Return ONLY valid JSON.

{
  "score": 0,
  "feedback": "",
  "strengths": [],
  "weaknesses": [],
  "communication": 0,
  "technicalKnowledge": 0,
  "problemSolving": 0,
  "confidence": 0,
  "recommendation": ""
}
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

      temperature: 0.3,
    });

    // ---------- AI Response ----------

    const content = response.choices[0].message.content;

    // ---------- Cleanup ----------

    const cleanedContent = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const match = cleanedContent.match(/\{[\s\S]*\}/);

    if (!match) {
      throw new Error("Invalid AI response format");
    }

    return JSON.parse(match[0]);
  } catch (error) {

    console.log("Evaluation Error:", error.message);

    return {
      score: 0,
      feedback: "AI evaluation failed",
      strengths: [],
      weaknesses: [],
      communication: 0,
      technicalKnowledge: 0,
      problemSolving: 0,
      confidence: 0,
      recommendation: "No recommendation available",
    };
  }
};

module.exports = {
  evaluateAnswer,
};
