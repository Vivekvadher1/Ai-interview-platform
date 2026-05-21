import { useNavigate } from "react-router-dom";

interface InterviewCardProps {
  role: string;

  difficulty: string;

  experience: number;

  technologies: string[];

  createdAt: string;

  id: string;
}
 

const InterviewCard = ({
  id,
  role,
  difficulty,
  experience,
  technologies,
  createdAt,
}: InterviewCardProps) => {

const navigate = useNavigate();

  return (
    <div onClick={() => navigate(
      `/interviews/${id}`
    )}
    
    className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-violet-500 transition">

      {/* TOP */}

      <div className="flex items-start justify-between">

        <div>
          <h2 className="text-xl font-bold">
            {role}
          </h2>

          <p className="text-slate-400 text-sm mt-1">
            {experience} Years Experience
          </p>
        </div>

        {/* DIFFICULTY */}

        <span
          className={`
            px-3 py-1 rounded-full text-xs font-medium

            ${
              difficulty === "Easy"
                ? "bg-green-500/20 text-green-400"

                : difficulty === "Medium"
                ? "bg-yellow-500/20 text-yellow-400"

                : "bg-red-500/20 text-red-400"
            }
          `}
        >
          {difficulty}
        </span>
      </div>

      {/* TECHNOLOGIES */}

      <div className="flex flex-wrap gap-2 mt-5">

        {technologies.map(
          (tech) => (
            <span
              key={tech}

              className="px-3 py-1 bg-slate-800 rounded-lg text-sm text-slate-300"
            >
              {tech}
            </span>
          )
        )}
      </div>

      {/* DATE */}

      <p className="text-xs text-slate-500 mt-6">
        Created:
        {" "}
        {new Date(
          createdAt
        ).toLocaleDateString()}
      </p>
    </div>
  );
};

export default InterviewCard;