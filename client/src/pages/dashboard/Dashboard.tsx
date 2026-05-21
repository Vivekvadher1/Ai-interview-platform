import { useEffect, useState } from "react";

import { getInterviews } from "../../services/interviewService";
import DashboardLayout from "../../components/layout/DashboardLayout";
import InterviewCard from "../../components/interview/InterviewCard";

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
    <DashboardLayout>
      <div className="space-y-6">
        {/* PAGE HEADER */}

        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-bold">Interviews</h1>
        </div>

        {/* INTERVIEW GRID */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {interviews.map((interview) => (
            <InterviewCard
              key={interview._id}
              role={interview.role}
              difficulty={interview.difficulty}
              experience={interview.experience}
              technologies={interview.technologies}
              createdAt={interview.createdAt}
            />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
