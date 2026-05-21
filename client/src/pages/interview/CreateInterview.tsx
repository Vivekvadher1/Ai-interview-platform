import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createInterview } from "../../services/interviewService";
import Button from "../../components/ui/Button";

const CreateInterview  = () => {
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState(0);
  const [difficulty, setDifficulty] = useState("Medium");
  const [technologies, setTechnologies] = useState("");

  // Navigation
  const navigate = useNavigate();

  // Submit handler
  const handleCreateInterview  = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const techArray = technologies
        .split(",")
        .map((tech) => tech.trim())
        .filter(Boolean);

      await createInterview({
        role,
        experience,
        difficulty,
        technologies: techArray,
      });

      // navigate after success
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-8">
        {/* Page Title */}
        <h1 className="text-3xl font-bold mb-8">Create Interview</h1>

        {/* Form */}
        <form onSubmit={handleCreateInterview } className="space-y-6">
          {/* Role */}
          <div>
            <label className="block mb-2 text-sm text-slate-300">Role</label>

            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
              type="text"
              placeholder="Frontend Devloper"
              className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none"
            />
          </div>

          {/* Experience */}
          <div>
            <label className="block mb-2 text-sm text-slate-300">
              Years of Experience
            </label>

            <input
              value={experience}
              onChange={(e) => setExperience(Number(e.target.value))}
              required
              type="Number"
              min={0}
              className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none"
            />
          </div>

          {/* Difficulty */}
          <div>
            <label className="block mb-2 text-sm text-slate-300">
              Difficulty
            </label>

            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none"
            >
              <option>Easy</option>

              <option>Medium</option>

              <option>Hard</option>
            </select>
          </div>

          {/* Technologies */}
          <div>
            <label className="block mb-2 text-sm text-slate-300">
              Technologies
            </label>

            <input
              value={technologies}
              onChange={(e) => setTechnologies(e.target.value)}
              required
              type="text"
              placeholder="React, TypeScript"
              className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none"
            />

            <p className="text-xs text-slate-400 mt-2">
              Separate technologies using commas
            </p>
          </div>

          <Button type="submit" label="Create Interview" />
        </form>
      </div>
    </div>
  );
};

export default CreateInterview ;
