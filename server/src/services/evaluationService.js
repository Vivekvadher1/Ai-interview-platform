const client = require("./aiClient");

// ----------- Evaluate Interview Answer ----------

const evaluateAnswer = async ({ question, answer }) => {
  const prompt = `
    You are a senior technical interviwer.
    
    Evaluate the candidate answer.

    Question: ${question}

    Candidate Answer: ${answer}

    IMPORTANT:
        Return ONLY valid JSON.

        Format:
        {
        "score": 8,
        "feedback": "Good understanding of React hooks but could explain useEffect more clearly."
        }

        Rules:
        - Score must be between 1 to 10
        - Feedback should be short and professional
        - No markdown
        - No explanation outside JSON
    `;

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

  return JSON.parse(cleanedContent);
};

module.exports = {
  evaluateAnswer,
};
