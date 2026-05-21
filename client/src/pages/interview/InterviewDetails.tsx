import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
  getInterviewById,
} from "../../services/interviewService";

interface Interview {
  _id: string;

  role: string;

  difficulty: string;

  experience: number;

  technologies: string[];

  createdAt: string;
}

const InterviewDetails = () => {

  const { id } =
    useParams();

  const [interview,
    setInterview] =
      useState<Interview | null>(
        null
      );

  useEffect(() => {

    const fetchInterview =
      async () => {

        try {

          if (!id) return;

          const data =
            await getInterviewById(
              id
            );

          setInterview(data);

        } catch (error) {

          console.log(error);
        }
      };

    fetchInterview();

  }, [id]);

  if (!interview) {
    return (
      <div className="text-white p-10">
        Loading...
      </div>
    );
  }

  return (
    <DashboardLayout>

      <div className="max-w-4xl">

        <h1 className="text-4xl font-bold">
          {interview.role}
        </h1>

        <div className="mt-6 flex gap-3 flex-wrap">

          {interview.technologies.map(
            (tech) => (
              <span
                key={tech}

                className="px-3 py-1 bg-slate-800 rounded-lg"
              >
                {tech}
              </span>
            )
          )}
        </div>

        <div className="mt-8 space-y-4 text-slate-300">

          <p>
            Difficulty:
            {" "}
            {interview.difficulty}
          </p>

          <p>
            Experience:
            {" "}
            {interview.experience}
            {" "}
            years
          </p>

          <p>
            Created:
            {" "}
            {new Date(
              interview.createdAt
            ).toLocaleDateString()}
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default InterviewDetails;