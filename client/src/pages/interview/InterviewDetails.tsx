import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";


import { getInterviewById } from "../../services/interviewService";
import { generateQuestions } from "../../services/aiService";
import Button from "../../components/ui/Button";

interface Interview {
    _id: string;

    role: string;

    difficulty: string;

    experience: number;

    technologies: string[];

    createdAt: string;
}

interface Question {
    _id: string;
    question: string;
    type: string;
    createdAt: string;
}

const InterviewDetails = () => {
    const { id } = useParams();

    const [interview, setInterview] = useState<Interview | null>(null);

    const [questions, setQuestions] = useState<Question[]>([]);

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchInterview = async () => {
            try {
                if (!id) return;

                const data = await getInterviewById(id);

                setInterview(data);
            } catch (error) {
                console.log(error);
            }
        };

        fetchInterview();
    }, [id]);

    const handleGenerateQuestions = async () => {
        try {
            if (!id) {
                return;
            }
            setLoading(true);

            const data = await generateQuestions(id);

            setQuestions(data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    if (!interview) {
        return <div className="text-white p-10">Loading...</div>;
    }

    return (

        <div className="max-w-4xl">
            <h1 className="text-4xl font-bold">{interview.role}</h1>

            <div className="mt-6 flex gap-3 flex-wrap">
                {interview.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-slate-800 rounded-lg">
                        {tech}
                    </span>
                ))}
            </div>

            <div className="mt-8 space-y-4 text-slate-300">
                <p>Difficulty: {interview.difficulty}</p>

                <p>Experience: {interview.experience} years</p>

                <p>Created: {new Date(interview.createdAt).toLocaleDateString()}</p>
            </div>

            <div className="mt-10">
                <h2 className="text-2xl font-bold mb-6">AI Questions</h2>

                <div className="space-y-4">
                    {questions.map((question) => (
                        <div
                            key={question._id}
                            className=" 
                    bg-slate-900
                    border
                    border-slate-800
                    p-5
                    rounded-2xl
                    hover:border-violet-500
                    transition
                "
                        >
                            <p className="text-slate-200">{question.question}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-6">
                <Button
                    label={loading ? "Generating..." : "Generate AI Questions"}
                    onClick={handleGenerateQuestions}
                />
            </div>
        </div>

    );
};

export default InterviewDetails;
