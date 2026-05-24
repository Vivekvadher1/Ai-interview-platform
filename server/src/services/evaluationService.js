const client = require("./aiClient");

// ----------- Evaluate Interview Answer ----------

const evaluateAnswer = async ({ question, answer }) => {
  const prompt = `
You are a senior FAANG technical interviewer.

Evaluate the candidate answer professionally.

Question:
${question}

Candidate Answer:
${answer}

IMPORTANT:
Return ONLY valid JSON.

Format:
{
  "score": 8,
  "feedback": "Strong understanding of React hooks and state management.",
  "strengths": [
    "Good React fundamentals",
    "Clear explanation"
  ],
  "weaknesses": [
    "Could improve optimization knowledge"
  ],
  "communication": 8,
  "technicalKnowledge": 9,
  "problemSolving": 7,
  "confidence": 8,
  "recommendation": "Practice advanced React performance optimization concepts."
}

Rules:
- Score between 1-10
- communication between 1-10
- technicalKnowledge between 1-10
- problemSolving between 1-10
- confidence between 1-10
- Return ONLY JSON
- No markdown
- No explanation outside JSON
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
