import { useEffect, useState } from "react";

import { getInterviews } from "../../services/interviewService";

import InterviewCard from "../../components/interview/InterviewCard";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";

interface Interview {
  _id: string;

  role: string;

  difficulty: string;

  experience: number;

  technologies: string[];

  createdAt: string;
  
}

function Dashboard() {
  const [interviews, setInterviews] = useState<Interview[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const data = await getInterviews();

        setInterviews(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchInterviews();
  }, []);

  return (

    <div className="space-y-6">
      {/* PAGE HEADER */}

      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold">
          Interviews
        </h1>
      </div>

      {/* INTERVIEW GRID */}

      {interviews.length === 0 ?
        (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-14 text-center flex flex-col items-center justify-center">

            {/* ICON */}
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center text-3xl mb-6 shadow-lg shadow-violet-500/20">
              🎤
            </div>

            {/* TITLE */}
            <h2 className="text-3xl font-bold mb-3">
              No Interviews Yet
            </h2>

            {/* DESCRIPTION */}
            <p className="text-slate-400 max-w-md mb-8 leading-relaxed">
              Create your first AI-powered mock interview and start practicing with real-world technical questions.
            </p>

            {/* BUTTON */}
            <Button
              label="Create New Interview"
              onClick={() =>
                navigate("/interview")
              }
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {interviews.map((interview) => (
              <InterviewCard
                id={interview._id}
                key={interview._id}
                role={interview.role}
                difficulty={interview.difficulty}
                experience={interview.experience}
                technologies={interview.technologies}
                createdAt={interview.createdAt}
              />
            ))}
          </div>
        )
      }


    </div>

  );
}

export default Dashboard;
