import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { evaluatePracticeAnswer } from "../../services/practiceService";

import { showErrorToast } from "../../utils/toast";
import type { PracticeEvaluation } from "../../types/practice";

const PracticeSession = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { question, skill, difficulty } = location.state || {};

  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const [evaluation, setEvaluation] = useState<PracticeEvaluation | null>(null);

  if (!question) {
    return (
      <div className="min-h-screen bg-[#040815] flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400 mb-4">
            No practice question found.
          </p>

          <button
            onClick={() => navigate("/practice")}
            className="px-6 py-3 rounded-xl bg-violet-600 text-white font-semibold"
          >
            Back to Practice
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = async () => {
    if (!answer.trim()) {
      showErrorToast("Please write an answer first");
      return;
    }

    try {
      setLoading(true);

      const result = await evaluatePracticeAnswer({
        question,
        answer,
      });

      setEvaluation(result.evaluation);
      console.log("Evaluation Result:", result);
    } catch (error) {
      console.error(error);

      showErrorToast(
        "Failed to evaluate answer"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#040815] px-4 py-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}

        <div className="mb-6">
          <div className="flex gap-3 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-violet-600/20 text-violet-300 text-sm">
              {skill}
            </span>

            <span className="px-3 py-1 rounded-full bg-fuchsia-600/20 text-fuchsia-300 text-sm">
              {difficulty}
            </span>
          </div>
        </div>

        {/* Question */}

        <div className="bg-[#0b1020] border border-white/10 rounded-3xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-white mb-4">
            Interview Question
          </h2>

          <p className="text-slate-300 leading-relaxed">
            {question}
          </p>
        </div>

        {/* Answer */}

        <div className="bg-[#0b1020] border border-white/10 rounded-3xl p-8 mb-6">
          <h2 className="text-xl font-bold text-white mb-4">
            Your Answer
          </h2>

          <textarea
            value={answer}
            onChange={(e) =>
              setAnswer(e.target.value)
            }
            placeholder="Write your answer here..."
            className="
              w-full
              min-h-[250px]
              rounded-2xl
              bg-slate-950
              border
              border-slate-800
              p-4
              text-slate-200
              resize-none
              outline-none
            "
          />

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="
              mt-5
              w-full
              py-4
              rounded-2xl
              font-bold
              text-white
              bg-gradient-to-r
              from-violet-600
              to-fuchsia-600
              disabled:opacity-50
            "
          >
            {loading
              ? "Evaluating..."
              : "Submit Answer"}
          </button>
        </div>

        {/* Evaluation */}

        {evaluation && (
          <div className="bg-[#0b1020] border border-white/10 rounded-3xl p-8">

            <h2 className="text-2xl font-bold text-white mb-6">
              Evaluation Result
            </h2>

            <div className="mb-6">
              <div className="text-5xl font-black text-violet-400">
                {evaluation.score}/10
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-6">

              <div className="bg-slate-900 p-4 rounded-xl">
                Communication: {evaluation.communication}
              </div>

              <div className="bg-slate-900 p-4 rounded-xl">
                Technical: {evaluation.technicalKnowledge}
              </div>

              <div className="bg-slate-900 p-4 rounded-xl">
                Problem Solving: {evaluation.problemSolving}
              </div>

              <div className="bg-slate-900 p-4 rounded-xl">
                Confidence: {evaluation.confidence}
              </div>

            </div>

            <div className="mb-6">
              <h3 className="text-lg font-bold text-green-400 mb-2">
                Strengths
              </h3>

              <ul className="list-disc pl-5 text-slate-300">
                {evaluation.strengths?.map(
                  (item: string, index: number) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-bold text-red-400 mb-2">
                Weaknesses
              </h3>

              <ul className="list-disc pl-5 text-slate-300">
                {evaluation.weaknesses?.map(
                  (item: string, index: number) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-bold text-white mb-2">
                Feedback
              </h3>

              <p className="text-slate-300">
                {evaluation.feedback}
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white mb-2">
                Recommendation
              </h3>

              <p className="text-slate-300">
                {evaluation.recommendation}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PracticeSession;